import { useState, useMemo } from "react";
import { Button, Select, Checkbox, Space } from "antd";
import { CloseOutlined, UpOutlined, DownOutlined } from "@ant-design/icons";
import { useGenerateStore } from "../../store/generateStore";
import ImageDetailPanel from "../../components/ImageDetailPanel";

interface ImageItem {
  url: string;
  taskId: string;
  indexInTask: number;
  globalIndex: number;
}

export default function AssetsPage() {
  const { tasks } = useGenerateStore();
  const [previewState, setPreviewState] = useState<{ taskId: string; index: number; globalIndex: number } | null>(null);

  // 获取所有已完成任务的图片，并保留任务信息
  const allImages: ImageItem[] = useMemo(() => {
    let globalIdx = 0;
    return tasks
      .filter((t) => t.status === "done" && t.images.length > 0)
      .flatMap((t) =>
        t.images.map((url, i) => ({ url, taskId: t.id, indexInTask: i, globalIndex: globalIdx++ }))
      );
  }, [tasks]);

  const previewTask = previewState ? tasks.find((t) => t.id === previewState.taskId) : null;

  // 切换到上一个任务
  const handlePrev = () => {
    if (!previewState || previewState.globalIndex <= 0) return;
    const prevItem = allImages[previewState.globalIndex - 1];
    if (prevItem) {
      setPreviewState({ taskId: prevItem.taskId, index: prevItem.indexInTask, globalIndex: prevItem.globalIndex });
    }
  };

  // 切换到下一个任务
  const handleNext = () => {
    if (!previewState || previewState.globalIndex >= allImages.length - 1) return;
    const nextItem = allImages[previewState.globalIndex + 1];
    if (nextItem) {
      setPreviewState({ taskId: nextItem.taskId, index: nextItem.indexInTask, globalIndex: nextItem.globalIndex });
    }
  };

  return (
    <div className={`assets-page ${previewState ? "with-detail" : ""}`}>
      <div className="assets-main">
        {/* 工具栏 */}
        <div className="assets-toolbar">
          <Space size="middle">
            <Select defaultValue="all" variant="borderless" style={{ width: 100 }} options={[
              { value: "all", label: "全部类型" },
              { value: "text2img", label: "文生图" },
              { value: "img2img", label: "图生图" },
            ]} />
            <Select defaultValue="all" variant="borderless" style={{ width: 100 }} options={[
              { value: "all", label: "日期筛选" },
              { value: "today", label: "今天" },
              { value: "week", label: "本周" },
              { value: "month", label: "本月" },
            ]} />
            <Checkbox>我收藏的</Checkbox>
          </Space>
          <Space size="small">
            <Button>批量操作</Button>
            <Button>时间降序</Button>
          </Space>
        </div>

        {/* 内容区 */}
        <div className="assets-content">
          {allImages.length === 0 ? (
            <div className="assets-empty">暂无资产，请先生成图片</div>
          ) : (
            <div className="assets-grid">
              {allImages.map((item) => (
                <div
                  key={`${item.url}-${item.globalIndex}`}
                  className={`assets-item ${previewState?.globalIndex === item.globalIndex ? "selected" : ""}`}
                  onClick={() => setPreviewState({ taskId: item.taskId, index: item.indexInTask, globalIndex: item.globalIndex })}
                >
                  <img src={item.url} alt={`asset-${item.globalIndex}`} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 全屏详情视图 - 覆盖整个页面 */}
      {previewState && previewTask && (
        <div className="detail-overlay">
          <div className="detail-full-preview">
            <CloseOutlined className="preview-close" onClick={() => setPreviewState(null)} />
            <div className="detail-full-image">
              <div className="preview-badge">AI生成</div>
              <img src={previewTask.images[previewState.index]} alt="preview" />
              <div className="preview-pagination">
                <span>{previewState.index + 1}</span>
                <span>/</span>
                <span>{previewTask.images.length}</span>
              </div>
            </div>
            {/* 上下切换按钮 */}
            <div className="preview-nav">
              <button
                className="preview-nav-btn"
                disabled={previewState.index <= 0}
                onClick={() => setPreviewState({ ...previewState, index: previewState.index - 1 })}
              >
                <UpOutlined />
              </button>
              <button
                className="preview-nav-btn"
                disabled={previewState.index >= previewTask.images.length - 1}
                onClick={() => setPreviewState({ ...previewState, index: previewState.index + 1 })}
              >
                <DownOutlined />
              </button>
            </div>
          </div>
          <ImageDetailPanel
            images={previewTask.images}
            index={previewState.index}
            prompt={previewTask.prompt}
            mode={previewTask.mode}
            options={previewTask.options}
            duration={previewTask.duration}
            tokens={previewTask.tokens}
            createdAt={previewTask.createdAt}
            onClose={() => setPreviewState(null)}
            onIndexChange={(i) => setPreviewState({ ...previewState, index: i })}
          />
        </div>
      )}
    </div>
  );
}
