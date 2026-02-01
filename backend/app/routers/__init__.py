from fastapi import APIRouter

from ..utils.response import ok
from .gallery import router as gallery_router
from .generate import router as generate_router
from .upload import router as upload_router

router = APIRouter()


@router.get("/health")
async def health():
    return ok({"status": "ok"})


router.include_router(generate_router, prefix="/generate")
router.include_router(upload_router, prefix="/upload")
router.include_router(gallery_router, prefix="/gallery")
