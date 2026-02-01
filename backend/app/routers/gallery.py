from fastapi import APIRouter, Body
from fastapi.responses import JSONResponse

from ..models import GalleryItem
from ..services.gallery_service import add_to_gallery, list_gallery, remove_from_gallery
from ..utils.response import fail, ok

router = APIRouter()


@router.get("/")
async def handle_list_gallery():
    items = await list_gallery()
    return ok(items)


@router.post("/")
async def handle_add_gallery(payload: dict = Body(...)):
    try:
        item = GalleryItem.model_validate(payload)
    except Exception:
        return JSONResponse(status_code=400, content=fail("invalid gallery item", 400))
    result = await add_to_gallery(item)
    if not result["ok"]:
        return JSONResponse(status_code=400, content=fail("gallery limit reached", 1001))
    return ok(result["item"])


@router.delete("/{item_id}")
async def handle_remove_gallery(item_id: str):
    if not item_id:
        return JSONResponse(status_code=400, content=fail("id is required", 400))
    removed = await remove_from_gallery(item_id)
    return ok({"removed": removed})
