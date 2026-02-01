import { useState } from "react";
import { Tabs } from "antd";
import ImageUploader from "../ImageUploader";

interface Props {
  fileUrl?: string;
  onUpload: (file: File) => void;
}

const REF_TYPES = [
  { key: "character", label: "角色特征", exampleImage: "/examples/shiba_01.jpg" },
  { key: "face", label: "人物长相", exampleImage: "/examples/cat_01.jpg" },
  { key: "general", label: "通用垫图", exampleImage: "/examples/fox_01.jpg" },
];

export default function RefImagePanel({ fileUrl, onUpload }: Props) {
  const [refType, setRefType] = useState("character");

  return (
    <div className="ref-image-panel">
      {/* 参考类型卡片 */}
      <div className="ref-type-card">
        <Tabs
          items={REF_TYPES.map((t) => ({ key: t.key, label: t.label }))}
          activeKey={refType}
          onChange={setRefType}
          size="small"
        />
        <div className="ref-upload-area">
          <ImageUploader
            fileUrl={fileUrl}
            onUpload={onUpload}
            compact
            label={`上传「${REF_TYPES.find((t) => t.key === refType)?.label}」参考图`}
            hint="从 历史创作 选择，支持 JPG/PNG"
          />
          <div className="ref-example-image">
            <img 
              src={REF_TYPES.find((t) => t.key === refType)?.exampleImage} 
              alt="示例" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
