import type { ReactNode } from "react";
import PromptInput from "../../../components/PromptInput";
import GenerateSettings from "../../../components/GenerateSettings";
import ImageUploader from "../../../components/ImageUploader";
import StyleCards from "../../../components/StyleCards";
import RefImagePanel from "../../../components/RefImagePanel";
import type { GenerateOptions } from "../../../types";

interface Props {
  header: ReactNode;
  mode: "text2img" | "img2img" | "style";
  prompt: string;
  onPromptChange: (v: string) => void;
  style?: string;
  onStyleChange: (v: string) => void;
  options: GenerateOptions;
  onOptionsChange: (v: GenerateOptions) => void;
  onGenerate: () => void;
  onUpload: (file: File) => void;
  uploadUrl?: string;
  loading?: boolean;
}

export default function LeftPanel(props: Props) {
  const {
    header,
    mode,
    prompt,
    onPromptChange,
    style,
    onStyleChange,
    options,
    onOptionsChange,
    onGenerate,
    onUpload,
    uploadUrl,
    loading,
  } = props;

  return (
    <section className="panel">
      {header}

      {mode === "text2img" && (
        <>
          <div className="panel-title">创意描述（必填）</div>
          <PromptInput value={prompt} onChange={onPromptChange} />
          <div className="disclaimer">内容由AI生成，禁止利用功能从事违法活动</div>
        </>
      )}

      {mode === "img2img" && (
        <>
          <RefImagePanel fileUrl={uploadUrl} onUpload={onUpload} />
          <div className="panel-title">创意描述（必填）</div>
          <PromptInput
            value={prompt}
            onChange={onPromptChange}
            placeholder="请描述你想生成的图片内容"
            showRecommend={false}
          />
          <div className="disclaimer">内容由AI生成，禁止利用功能从事违法活动</div>
        </>
      )}

      {mode === "style" && (
        <>
          <ImageUploader fileUrl={uploadUrl} onUpload={onUpload} />
          <div className="panel-title">风格描述（必填）</div>
          <PromptInput
            value={prompt}
            onChange={onPromptChange}
            placeholder="请描述你想转绘成的图片效果，如：变成吉卜力风格"
          />
          <div className="style-cards-title">没有想法？试试转绘成这些风格：</div>
          <StyleCards value={style} onChange={onStyleChange} />
        </>
      )}

      <GenerateSettings
        value={options}
        onChange={onOptionsChange}
        onGenerate={onGenerate}
        loading={loading}
        showQuality={mode !== "img2img"}
      />
    </section>
  );
}
