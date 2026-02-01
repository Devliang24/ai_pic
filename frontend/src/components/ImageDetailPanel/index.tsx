import { useState, useEffect } from "react";
import { Tag, Button, message } from "antd";
import {
  DownloadOutlined,
  StarOutlined,
  CopyOutlined,
} from "@ant-design/icons";
import type { GenerateOptions, Mode } from "../../types";
import "./style.css";

interface Props {
  images: string[];
  index: number;
  prompt?: string;
  mode?: Mode;
  options?: GenerateOptions;
  duration?: number;
  tokens?: number;
  createdAt?: number;
  onClose: () => void;
  onIndexChange?: (index: number) => void;
}

const MODE_LABELS: Record<Mode, string> = {
  text2img: "文生图",
  img2img: "参考生图",
  style: "风格转绘",
};

const QUALITY_LABELS: Record<string, string> = {
  sd: "标清",
  hd: "高清",
  "2k": "2K",
  "4k": "4K",
};

// 根据模式显示模型名称
const MODEL_LABELS: Record<Mode, string> = {
  text2img: "Qwen Image Plus",
  img2img: "Qwen Image Plus",
  style: "Qwen Image Plus",
};

export default function ImageDetailPanel({
  images,
  index: initialIndex,
  prompt,
  mode,
  options,
  duration,
  tokens,
  createdAt,
  onClose,
  onIndexChange,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const currentUrl = images[currentIndex];

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, images]);

  const handleThumbClick = (i: number) => {
    setCurrentIndex(i);
    onIndexChange?.(i);
  };

  const handleDownload = () => {
    if (currentUrl) {
      const link = document.createElement("a");
      link.href = currentUrl;
      link.download = `ai-image-${Date.now()}.png`;
      link.click();
    }
  };

  const handleCopyPrompt = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      message.success("已复制提示词");
    }
  };

  const formatDate = (ts?: number) => {
    if (!ts) return "";
    return new Date(ts).toLocaleString("zh-CN");
  };

  // 计算图片尺寸
  const getImageSize = () => {
    if (!options?.ratio || !options?.quality) return "";
    const qualityMap: Record<string, number> = { sd: 512, hd: 1024, "2k": 1728, "4k": 2048 };
    const base = qualityMap[options.quality] || 1024;
    const [w, h] = options.ratio.split(":").map(Number);
    if (w > h) {
      return `${base} x ${Math.round(base * h / w)}`;
    } else {
      return `${Math.round(base * w / h)} x ${base}`;
    }
  };

  return (
    <div className="image-detail-panel">
      {/* 顶部栏 */}
      <div className="detail-panel-header">
        <span className="detail-panel-date">{formatDate(createdAt)}</span>
        <div className="detail-panel-actions">
          <CopyOutlined onClick={handleCopyPrompt} title="复制提示词" />
          <DownloadOutlined onClick={handleDownload} title="下载" />
          <StarOutlined title="收藏" />
        </div>
      </div>

      {/* 缩略图列表 */}
      <div className="detail-panel-thumbs">
        {images.map((url, i) => (
          <div
            key={i}
            className={`detail-panel-thumb ${i === currentIndex ? "active" : ""}`}
            onClick={() => handleThumbClick(i)}
          >
            <img src={url} alt={`thumb-${i}`} />
          </div>
        ))}
      </div>

      {/* 提示词区域 */}
      <div className="detail-panel-section">
        <div className="detail-panel-label">提示词</div>
        <div className="detail-panel-prompt">
          {prompt}
        </div>
      </div>

      {/* 标签信息 */}
      <div className="detail-panel-tags">
        {mode && <Tag>{MODEL_LABELS[mode]}</Tag>}
        {options?.ratio && <Tag>{options.ratio}</Tag>}
        {options?.quality && <Tag>{QUALITY_LABELS[options.quality]}</Tag>}
        {getImageSize() && <Tag>{getImageSize()}</Tag>}
      </div>

      {/* 底部操作按钮 */}
      <div className="detail-panel-bottom-actions">
        <Button icon={<span>🖼️</span>}>参考生图</Button>
        <Button icon={<span>🎬</span>}>图生视频</Button>
        <Button icon={<span>✏️</span>}>重新编辑</Button>
        <Button icon={<span>🔄</span>}>再次生成</Button>
      </div>
    </div>
  );
}
