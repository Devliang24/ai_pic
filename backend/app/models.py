from __future__ import annotations

from enum import Enum
from typing import Any, Optional

from pydantic import BaseModel, Field


class Quality(str, Enum):
    sd = "sd"
    hd = "hd"
    k2 = "2k"
    k4 = "4k"


class Mode(str, Enum):
    text2img = "text2img"
    img2img = "img2img"
    style = "style"


class GenerateOptions(BaseModel):
    ratio: str
    count: int
    quality: Quality


class GenerateResult(BaseModel):
    images: list[str]
    width: int
    height: int
    options: GenerateOptions


class GalleryItem(BaseModel):
    id: str
    url: str
    prompt: str
    mode: Mode
    createdAt: str
    options: GenerateOptions


class GalleryStore(BaseModel):
    items: list[GalleryItem] = Field(default_factory=list)


class ApiResponse(BaseModel):
    code: int
    data: Optional[Any]
    message: str
