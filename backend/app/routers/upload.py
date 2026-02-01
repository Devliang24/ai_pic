import time
from pathlib import Path

from fastapi import APIRouter, File, UploadFile
from fastapi.responses import JSONResponse

from ..config import UPLOAD_DIR
from ..utils.response import fail, ok

router = APIRouter()

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE = 10 * 1024 * 1024


@router.post("/")
async def handle_upload(file: UploadFile = File(...)):
    if not file:
        return JSONResponse(status_code=400, content=fail("file is required", 400))
    if file.content_type not in ALLOWED_TYPES:
        return JSONResponse(status_code=400, content=fail("Invalid file type", 400))
    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        return JSONResponse(status_code=400, content=fail("File too large", 400))
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    filename = file.filename or "upload"
    ext = Path(filename).suffix
    base = Path(filename).stem
    safe_base = "-".join(base.split()) or "upload"
    target_name = f"{int(time.time() * 1000)}-{safe_base}{ext}"
    target_path = UPLOAD_DIR / target_name
    with open(target_path, "wb") as f:
        f.write(content)
    return ok({"url": f"/uploads/{target_name}"})
