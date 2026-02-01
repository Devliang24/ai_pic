import { useState, useEffect } from "react";
import { Modal, Tag, Button, message } from "antd";
import {
  LeftOutlined,
  PictureOutlined,
  CopyOutlined,
  DownloadOutlined,
  StarOutlined,
} from "@ant-design/icons";
import type { GenerateOptions, Mode } from "../../types";

interface Props {
  open: boolean;
  images: string[];
  index: number;
  prompt?: string;
  mode?: Mode;
  options?: GenerateOptions;
  duration?: number;
  tokens?: number;
  createdAt?: number;
  onClose: () => void;
}

const MODE_LABELS: Record<Mode, string> = {
  text2img: "文生图",
  img2img: "参考生图",
  style: "风格转绘",
};

const QUALITY_LABELS: Record<string, string> = {
  sd: "标清",
  hd: "高清",
  "2k": "2K 高清",
  "4k": "4K 超清",
};

export default function ImageDetailModal({
  open,
  images,
  index: initialIndex,
  prompt,
  mode,
  options,
  duration,
  tokens,
  createdAt,
  onClose,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const currentUrl = images[currentIndex];

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, open]);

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

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width="90vw"
      style={{ maxWidth: 1400, top: 20 }}
      className="image-detail-modal"
      closeIcon={null}
    >
      <div className="detail-layout">
        {/* 左侧大图区域 */}
        <div className="detail-left">
          <div className="detail-back" onClick={onClose}>
            <LeftOutlined /> 返回
          </div>
          <div className="detail-image-wrapper">
            {currentUrl && (
              <img src={currentUrl} alt="preview" className="detail-main-image" />
            )}
          </div>
        </div>

        {/* 右侧信息面板 */}
        <div className="detail-right">
          <div className="detail-header">
            <PictureOutlined />
            <span className="detail-mode">{mode ? MODE_LABELS[mode] : "文生图"}</span>
            <span className="detail-date">{formatDate(createdAt)}</span>
          </div>

          <div className="detail-section">
            <div className="detail-section-title">
              创意描述
              <CopyOutlined className="copy-btn" onClick={handleCopyPrompt} />
            </div>
            <div className="detail-prompt">{prompt}</div>
          </div>

          <div className="detail-tags">
            {options?.ratio && <Tag>图片 {options.ratio}</Tag>}
            <Tag>{options?.quality ? QUALITY_LABELS[options.quality] : "高清"}</Tag>
            {duration !== undefined && <Tag>{duration}s</Tag>}
            {tokens !== undefined && <Tag>{tokens} tokens</Tag>}
          </div>

          {/* 缩略图列表 */}
          <div className="detail-thumbnails">
            {images.map((url, i) => (
              <div
                key={i}
                className={`detail-thumb ${i === currentIndex ? "active" : ""}`}
                onClick={() => setCurrentIndex(i)}
              >
                <img src={url} alt={`thumb-${i}`} />
              </div>
            ))}
          </div>

          {/* 操作按钮 */}
          <div className="detail-actions">
            <Button icon={<DownloadOutlined />} onClick={handleDownload}>
              下载
            </Button>
            <Button icon={<StarOutlined />}>收藏</Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
