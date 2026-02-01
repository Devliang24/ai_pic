import { useMemo, useState, useEffect } from "react";
import { message, Tabs } from "antd";
import ContentLayout from "../../components/Layout/ContentLayout";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";
import type { GenerateOptions } from "../../types";
import { uploadImage } from "../../services/api";
import { useGenerateStore } from "../../store/generateStore";

type ModeType = "text2img" | "img2img" | "style";

const DEFAULT_PROMPTS: Record<ModeType, string> = {
  text2img: "一副典雅庄重的对联悬挂于厅堂之中，房间是个安静古典的中式布置，桌子上放着一些青花瓷，对联上左书“义本生知人机同道善思新”，右书“通云赋智乾坤启数高志远”， 横批“智启通义”，字体飘逸，在中间挂着一幅中国风的画作，内容是岳阳楼。",
  img2img: "",
  style: "",
};

export default function HomePage() {
  const [mode, setMode] = useState<ModeType>("text2img");
  const [prompts, setPrompts] = useState<Record<ModeType, string>>(DEFAULT_PROMPTS);
  const [style, setStyle] = useState<string>();
  const [options, setOptions] = useState<GenerateOptions>({
    ratio: "9:16",
    count: 4,
    quality: "hd",
  });
  const [uploadUrl, setUploadUrl] = useState<string>();

  const { startGenerate, getCurrentTask, editingTaskId, setEditingTaskId, tasks } = useGenerateStore();
  const currentTask = getCurrentTask();
  const isGenerating = currentTask?.status === "running";

  const prompt = prompts[mode];
  const setPrompt = (value: string) => {
    setPrompts((prev) => ({ ...prev, [mode]: value }));
  };

  // 监听编辑任务ID，回显提示词
  useEffect(() => {
    if (editingTaskId) {
      const task = tasks.find((t) => t.id === editingTaskId);
      if (task) {
        setPrompts((prev) => ({ ...prev, [task.mode]: task.prompt }));
        setMode(task.mode);
        setOptions(task.options);
        // 清除编辑标记
        setEditingTaskId(null);
      }
    }
  }, [editingTaskId, tasks, setEditingTaskId]);

  const tabs = useMemo(
    () => [
      { key: "text2img", label: "文生图" },
      { key: "img2img", label: "参考生图" },
      { key: "style", label: "风格转绘" },
    ],
    []
  );

  const handleGenerate = async () => {
    if (isGenerating) {
      message.warning("正在生成，请稍候");
      return;
    }
    if (!prompt.trim()) {
      message.warning("请输入提示词");
      return;
    }
    if (mode !== "text2img" && !uploadUrl) {
      message.warning("请先上传图片");
      return;
    }
    try {
      const promptText = style ? `${prompt}，风格：${style}` : prompt;
      // 后台执行，不阻塞 UI
      startGenerate(
        promptText,
        mode,
        options,
        uploadUrl,
        mode === "style" ? "style" : undefined
      ).catch((e: any) => {
        message.error(e?.message || "生成失败");
      });
    } catch (e: any) {
      message.error(e?.message || "生成失败");
    }
  };

  const handleUpload = async (file: File) => {
    try {
      const url = await uploadImage(file);
      setUploadUrl(url);
      message.success("上传成功");
    } catch (e: any) {
      message.error(e?.message || "上传失败");
    }
  };

  return (
    <ContentLayout>
      <LeftPanel
        header={
          <Tabs
            items={tabs}
            activeKey={mode}
            onChange={(key) => setMode(key as typeof mode)}
          />
        }
        mode={mode}
        prompt={prompt}
        onPromptChange={setPrompt}
        style={style}
        onStyleChange={setStyle}
        options={options}
        onOptionsChange={setOptions}
        onGenerate={handleGenerate}
        onUpload={handleUpload}
        uploadUrl={uploadUrl}
        loading={isGenerating}
      />
      <RightPanel />
    </ContentLayout>
  );
}
