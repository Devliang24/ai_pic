from typing import Optional

from fastapi import APIRouter, Body
from fastapi.responses import JSONResponse

from ..models import GenerateOptions, Quality
from ..services.llm_service import img2img, text2img
from ..utils.response import fail, ok

router = APIRouter()

COUNT_SET = {1, 2, 4, 8, 12}
QUALITY_SET = {"sd", "hd", "2k", "4k"}
# Qwen-Image 仅支持 5 种固定尺寸
RATIO_SET = {"16:9", "9:16", "1:1", "4:3", "3:4"}


def parse_options(payload: dict) -> Optional[GenerateOptions]:
    ratio = str(payload.get("ratio") or "1:1")
    try:
        count = int(payload.get("count") or 4)
    except (TypeError, ValueError):
        return None
    quality = str(payload.get("quality") or "hd")
    if count not in COUNT_SET or quality not in QUALITY_SET or ratio not in RATIO_SET:
        return None
    return GenerateOptions(ratio=ratio, count=count, quality=Quality(quality))


@router.post("/text2img")
async def handle_text2img(payload: dict = Body(...)):
    prompt = payload.get("prompt")
    if not prompt or not isinstance(prompt, str):
        return JSONResponse(status_code=400, content=fail("prompt is required", 400))
    options = parse_options(payload)
    if not options:
        return JSONResponse(status_code=400, content=fail("invalid options", 400))
    try:
        result = await text2img(prompt, options)
        return ok({**result, "options": options})
    except Exception as exc:
        return JSONResponse(status_code=500, content=fail(str(exc), 500))


@router.post("/img2img")
async def handle_img2img(payload: dict = Body(...)):
    prompt = payload.get("prompt")
    image_url = payload.get("imageUrl")
    if not image_url or not isinstance(image_url, str):
        return JSONResponse(status_code=400, content=fail("imageUrl is required", 400))
    if not prompt or not isinstance(prompt, str):
        return JSONResponse(status_code=400, content=fail("prompt is required", 400))
    options = parse_options(payload)
    if not options:
        return JSONResponse(status_code=400, content=fail("invalid options", 400))
    try:
        result = await img2img(image_url, prompt, options)
        return ok({**result, "options": options})
    except Exception as exc:
        return JSONResponse(status_code=500, content=fail(str(exc), 500))
