from pathlib import Path
from typing import Optional

from pydantic import AliasChoices, Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    port: int = 3001
    upload_dir: str = "uploads"
    data_dir: str = "data"
    gallery_limit: int = 100
    llm_provider: str = Field(
        default="dashscope", validation_alias=AliasChoices("LLM_PROVIDER")
    )
    llm_api_key: Optional[str] = Field(
        default=None,
        validation_alias=AliasChoices("LLM_API_KEY", "DASHSCOPE_API_KEY"),
    )
    llm_api_endpoint: str = Field(
        default="https://dashscope.aliyuncs.com/api/v1",
        validation_alias=AliasChoices("LLM_API_ENDPOINT", "DASHSCOPE_API_ENDPOINT"),
    )
    llm_model: str = Field(
        default="qwen-image-plus",
        validation_alias=AliasChoices("LLM_MODEL", "DASHSCOPE_MODEL"),
    )

    model_config = SettingsConfigDict(
        env_file=".env", env_file_encoding="utf-8", case_sensitive=False
    )


settings = Settings()

BASE_DIR = Path(__file__).resolve().parents[1]
UPLOAD_DIR = BASE_DIR / settings.upload_dir
DATA_DIR = BASE_DIR / settings.data_dir
