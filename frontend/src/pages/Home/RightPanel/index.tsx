import { useState, useRef } from "react";
import { Tag, Skeleton, message } from "antd";
import { PictureOutlined, CopyOutlined, EditOutlined, SyncOutlined, StarOutlined, CloseOutlined, UpOutlined, DownOutlined } from "@ant-design/icons";
import ImageGrid from "../../../components/ImageGrid";
import ImageDetailPanel from "../../../components/ImageDetailPanel";
import { useGenerateStore } from "../../../store/generateStore";
import type { Mode } from "../../../types";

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

const getRatioPadding = (ratio?: string) => {
  if (!ratio) return 100;
  const [w, h] = ratio.split(":").map((v) => Number(v.trim()));
  if (!w || !h) return 100;
  return (h / w) * 100;
};

export default function RightPanel() {
  const { tasks, currentTaskId, setCurrentTaskId, setEditingTaskId, startGenerate } = useGenerateStore();
  const [previewState, setPreviewState] = useState<{ taskId: string; index: number } | null>(null);
  const taskRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // 正在生成的任务
  const runningTask = tasks.find((t) => t.status === "running");
  // 已完成的任务
  const completedTasks = tasks.filter((t) => t.status === "done" && t.images.length > 0);
  const skeletonPadding = getRatioPadding(runningTask?.options?.ratio);

  const handlePreview = (taskId: string, index: number) => {
    setPreviewState({ taskId, index });
  };

  const handleCopyPrompt = (prompt?: string) => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      message.success("已复制提示词");
    }
  };

  const handleRegenerate = async (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    try {
      // 使用相同的参数重新生成
      await startGenerate(
        task.prompt,
        task.mode,
        task.options,
        task.uploadUrl,
        task.styleMode
      );
    } catch (e: any) {
      console.error('重新生成失败:', e);
    }
  };

  const scrollToTask = (taskId: string) => {
    const el = taskRefs.current[taskId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectTask = (taskId: string, shouldScroll = false) => {
    setCurrentTaskId(taskId);
    if (shouldScroll) {
      scrollToTask(taskId);
    }
  };
  const previewTask = previewState ? tasks.find((t) => t.id === previewState.taskId) : null;

  // 普通模式：显示任务列表 + 缩略图
  return (
    <>
      <section className="panel result-panel result-waterfall">
        {/* 生成中占位卡片 */}
        {runningTask && (
          <div className="task-card task-card-loading">
            <div className="task-card-meta">
              <div className="task-card-header">
                <PictureOutlined />
                <span className="result-mode">
                  {runningTask.mode ? MODE_LABELS[runningTask.mode] : "文生图"}
                </span>
                {runningTask.options?.ratio && <Tag>{runningTask.options.ratio}</Tag>}
                {runningTask.options?.count && <Tag>{runningTask.options.count}张</Tag>}
                <Tag>{QUALITY_LABELS[runningTask.options?.quality || "hd"]}</Tag>
              </div>
              <div className="task-card-prompt">
                <span>{runningTask.prompt}</span>
                {runningTask.prompt && (
                  <CopyOutlined
                    className="copy-icon"
                    title="复制提示词"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyPrompt(runningTask.prompt);
                    }}
                  />
                )}
              </div>
            </div>
            <div className="task-card-skeleton">
              {Array.from({ length: runningTask.options?.count || 4 }).map((_, i) => (
                <Skeleton.Image
                  key={i}
                  active
                  className="skeleton-image"
                  style={{ paddingBottom: `${skeletonPadding}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* 已完成的历史任务卡片 */}
        {completedTasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.id === currentTaskId ? "active" : ""}`}
            onClick={() => handleSelectTask(task.id)}
            ref={(el) => {
              taskRefs.current[task.id] = el;
            }}
          >
            <div className="task-card-meta">
              <div className="task-card-header">
                <PictureOutlined />
                <span className="result-mode">
                  {task.mode ? MODE_LABELS[task.mode] : "文生图"}
                </span>
                {task.options?.ratio && <Tag>{task.options.ratio}</Tag>}
                {task.options?.count && <Tag>{task.options.count}张</Tag>}
                <Tag>{QUALITY_LABELS[task.options?.quality || "hd"]}</Tag>
                {task.duration !== undefined && <Tag>{task.duration}s</Tag>}
                {task.tokens !== undefined && <Tag>{task.tokens} tokens</Tag>}
                <div className="task-card-actions">
                  <StarOutlined
                    title="收藏"
                    onClick={(e) => {
                      e.stopPropagation();
                      message.info("暂未开发");
                    }}
                  />
                  <CopyOutlined
                    title="复制提示词"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyPrompt(task.prompt);
                    }}
                  />
                  <EditOutlined
                    title="编辑"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingTaskId(task.id);
                    }}
                  />
                  <SyncOutlined
                    title="重新生成"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRegenerate(task.id);
                    }}
                  />
                </div>
              </div>
              <div className="task-card-prompt">
                <span>{task.prompt}</span>
              </div>
            </div>
            <ImageGrid
              images={task.images}
              onPreview={(index) => handlePreview(task.id, index)}
            />
          </div>
        ))}

        {/* 空状态 */}
        {!runningTask && completedTasks.length === 0 && (
          <div className="result-empty">暂无结果，请输入提示词开始生成</div>
        )}
      </section>

      {/* 右侧缩略图栏 */}
      {completedTasks.length > 0 && (
        <aside className="task-thumbnails">
          {completedTasks.map((task) => (
            <div
              key={task.id}
              className={`task-thumb ${task.id === currentTaskId ? "active" : ""}`}
              onClick={() => handleSelectTask(task.id, true)}
            >
              <img src={task.images[0]} alt="preview" />
            </div>
          ))}
        </aside>
      )}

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
    </>
  );
}
