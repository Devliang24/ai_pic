import { Button, Select } from "antd";
import type { GenerateOptions, Quality } from "../../types";

// Qwen-Image 支持的 5 种固定尺寸
const RATIO_OPTIONS = [
  { label: "16:9 (横屏)", value: "16:9" },
  { label: "9:16 (竖屏)", value: "9:16" },
  { label: "1:1 (正方)", value: "1:1" },
  { label: "4:3", value: "4:3" },
  { label: "3:4", value: "3:4" },
];
const COUNT_OPTIONS = [1, 2, 4, 8, 12];
const QUALITY_OPTIONS: { label: string; value: Quality }[] = [
  { label: "高清 HD", value: "hd" },
];

interface Props {
  value: GenerateOptions;
  onChange: (v: GenerateOptions) => void;
  onGenerate: () => void;
  loading?: boolean;
  showQuality?: boolean;
}

export default function GenerateSettings({ value, onChange, onGenerate, loading, showQuality = true }: Props) {
  return (
    <div className="settings-row">
      <Select
        value={value.ratio}
        onChange={(ratio) => onChange({ ...value, ratio })}
        options={RATIO_OPTIONS}
      />
      <Select
        value={value.count}
        onChange={(count) => onChange({ ...value, count })}
        options={COUNT_OPTIONS.map((c) => ({ label: `${c}张`, value: c }))}
      />
      {showQuality && (
        <Select
          value={value.quality}
          onChange={(quality) => onChange({ ...value, quality })}
          options={QUALITY_OPTIONS}
        />
      )}
      <Button type="primary" className="generate-btn" onClick={onGenerate} loading={loading} disabled={loading}>
        生成
      </Button>
    </div>
  );
}
