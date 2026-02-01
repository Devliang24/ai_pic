import asyncio
import time
from http import HTTPStatus
from urllib.parse import quote

import dashscope
from dashscope import ImageSynthesis

from ..config import settings
from ..models import GenerateOptions
from ..utils.image_sizing import get_size_from_ratio


def _mock_text2img(prompt: str, options: GenerateOptions) -> dict:
    size = get_size_from_ratio(options.ratio, options.quality)
    width, height = size["width"], size["height"]
    images = [
        f"https://placehold.co/{width}x{height}?text={quote(f'AI {i + 1}')}"
        for i in range(options.count)
    ]
    return {"images": images, "width": width, "height": height, "duration": 0.5, "tokens": 100}


def _normalize_provider() -> str:
    return (settings.llm_provider or "dashscope").strip().lower()


def _configure_dashscope() -> None:
    if settings.llm_api_endpoint:
        dashscope.base_http_api_url = settings.llm_api_endpoint
    if settings.llm_api_key:
        dashscope.api_key = settings.llm_api_key


def _extract_urls(rsp) -> list[str]:
    output = getattr(rsp, "output", None)
    if isinstance(output, dict):
        results = output.get("results") or []
        return [
            item.get("url")
            for item in results
            if isinstance(item, dict) and item.get("url")
        ]
    if output is not None:
        results = getattr(output, "results", None) or []
        urls: list[str] = []
        for item in results:
            url = item.get("url") if isinstance(item, dict) else getattr(item, "url", None)
            if url:
                urls.append(url)
        if urls:
            return urls
        choices = getattr(output, "choices", None) or []
        for choice in choices:
            message = choice.get("message") if isinstance(choice, dict) else getattr(choice, "message", None)
            content = message.get("content") if isinstance(message, dict) else getattr(message, "content", None)
            if isinstance(content, list):
                for part in content:
                    if isinstance(part, dict) and part.get("image"):
                        urls.append(part["image"])
        return urls
    return []


def _dashscope_text2img_sync(prompt: str, options: GenerateOptions) -> dict:
    if not settings.llm_api_key:
        raise RuntimeError("DASHSCOPE_API_KEY is required")
    _configure_dashscope()
    size = get_size_from_ratio(options.ratio, options.quality)
    width, height = size["width"], size["height"]
    size_str = f"{width}*{height}"
    images: list[str] = []
    total_tokens = 0
    start_time = time.time()
    for _ in range(max(1, options.count)):
        req = {
            "model": settings.llm_model,
            "prompt": prompt,
            "negative_prompt": " ",
            "n": 1,
            "size": size_str,
            "prompt_extend": True,
            "watermark": False,
        }
        rsp = ImageSynthesis.call(api_key=settings.llm_api_key, **req)
        if rsp.status_code != HTTPStatus.OK:
            code = getattr(rsp, "code", None)
            message = getattr(rsp, "message", None)
            raise RuntimeError(
                f"DashScope error: status={rsp.status_code}, code={code}, message={message}"
            )
        urls = _extract_urls(rsp)
        if not urls:
            raise RuntimeError("DashScope returned no images")
        images.extend(urls)
        # Extract token usage if available
        usage = getattr(rsp, "usage", None)
        if usage:
            total_tokens += getattr(usage, "image_count", 0) or 0
    duration = round(time.time() - start_time, 2)
    return {"images": images[: options.count], "width": width, "height": height, "duration": duration, "tokens": total_tokens or options.count}


async def text2img(prompt: str, options: GenerateOptions) -> dict:
    provider = _normalize_provider()
    if provider in {"dashscope", "aliyun"}:
        return await asyncio.to_thread(_dashscope_text2img_sync, prompt, options)
    if provider in {"mock", "placeholder"}:
        return _mock_text2img(prompt, options)
    raise RuntimeError(f"Unsupported LLM provider: {settings.llm_provider}")


async def img2img(image_url: str, prompt: str, options: GenerateOptions) -> dict:
    return await text2img(prompt, options)
