import { useEffect, useState } from "react";
import { message } from "antd";
import { listGallery } from "../../services/api";
import type { GalleryItem } from "../../types";

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    listGallery()
      .then(setItems)
      .catch((e) => message.error(e?.message || "加载失败"));
  }, []);

  return (
    <div className="page gallery-page">
      <div className="page-title">作品集</div>
      {items.length === 0 ? (
        <div className="assets-empty">暂无作品</div>
      ) : (
        <div className="gallery-grid">
          {items.map((it) => (
            <div key={it.id} className="gallery-item">
              <img src={it.url} alt={it.prompt} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
