import asyncio
import json

import aiofiles

from ..config import DATA_DIR, settings
from ..models import GalleryItem, GalleryStore

STORE_PATH = DATA_DIR / "gallery.json"
_lock = asyncio.Lock()


async def _ensure_store() -> GalleryStore:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not STORE_PATH.exists():
        store = GalleryStore()
        await _save_store(store)
        return store
    async with aiofiles.open(STORE_PATH, "r", encoding="utf-8") as f:
        raw = await f.read()
    try:
        payload = json.loads(raw) if raw else {"items": []}
    except json.JSONDecodeError:
        payload = {"items": []}
    return GalleryStore.model_validate(payload)


async def _save_store(store: GalleryStore) -> None:
    payload = store.model_dump(mode="json")
    async with aiofiles.open(STORE_PATH, "w", encoding="utf-8") as f:
        await f.write(json.dumps(payload, ensure_ascii=False, indent=2))


async def list_gallery() -> list[GalleryItem]:
    async with _lock:
        store = await _ensure_store()
        return store.items


async def add_to_gallery(item: GalleryItem):
    async with _lock:
        store = await _ensure_store()
        if len(store.items) >= settings.gallery_limit:
            return {"ok": False, "reason": "GALLERY_LIMIT"}
        store.items.insert(0, item)
        await _save_store(store)
        return {"ok": True, "item": item}


async def remove_from_gallery(item_id: str) -> bool:
    async with _lock:
        store = await _ensure_store()
        before = len(store.items)
        store.items = [it for it in store.items if it.id != item_id]
        removed = len(store.items) != before
        if removed:
            await _save_store(store)
        return removed
