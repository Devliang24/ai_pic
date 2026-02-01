from ..models import Quality

# Qwen-Image 支持的固定尺寸
RATIO_SIZES = {
    "16:9": {"width": 1664, "height": 928},
    "9:16": {"width": 928, "height": 1664},
    "1:1": {"width": 1328, "height": 1328},
    "4:3": {"width": 1472, "height": 1104},
    "3:4": {"width": 1104, "height": 1472},
}


def get_size_from_ratio(ratio: str, quality: Quality) -> dict:
    # Qwen-Image 不支持质量缩放，直接返回固定尺寸
    base_size = RATIO_SIZES.get(ratio, {"width": 1328, "height": 1328})
    return base_size
