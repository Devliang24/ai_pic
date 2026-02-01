from typing import Any


def ok(data: Any, message: str = "success") -> dict:
    return {"code": 0, "data": data, "message": message}


def fail(message: str = "error", code: int = 1) -> dict:
    return {"code": code, "data": None, "message": message}
