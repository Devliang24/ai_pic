# FastAPI Backend

## 安装依赖
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## 运行
```bash
uvicorn app.main:app --reload --port 3001
```

## 环境变量
参考 `.env.example`。

必填：
- `LLM_API_KEY`（或 `DASHSCOPE_API_KEY`）

可选：
- `LLM_PROVIDER`（默认 `dashscope`）
- `LLM_API_ENDPOINT`（默认 `https://dashscope.aliyuncs.com/api/v1`）
- `LLM_MODEL`（默认 `qwen-image-plus`）
