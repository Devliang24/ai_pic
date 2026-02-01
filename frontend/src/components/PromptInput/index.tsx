import { Input } from "antd";
import { DeleteOutlined, SyncOutlined } from "@ant-design/icons";
import { useState } from "react";

const RECOMMEND_TAGS = [
  "猫的疑问",
  "猫耳少年",
  "废土末日",
  "午后心事",
  "梅雨季节",
  "夏日沙滩",
  "星空下",
  "古风建筑",
];

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  showRecommend?: boolean;
}

export default function PromptInput({ value, onChange, placeholder, showRecommend = true }: Props) {
  const [tagIndex, setTagIndex] = useState(0);
  const visibleTags = RECOMMEND_TAGS.slice(tagIndex, tagIndex + 4);

  const handleRefresh = () => {
    const next = (tagIndex + 4) % RECOMMEND_TAGS.length;
    setTagIndex(next);
  };

  const handleTagClick = (tag: string) => {
    onChange(tag);
  };

  return (
    <div className="prompt-area">
      <Input.TextArea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "请描述你想要生成的图片..."}
        rows={10}
        variant="borderless"
      />
      {showRecommend && (
        <div className="prompt-footer">
          <div className="prompt-recommend">
            <span className="recommend-label">推荐：</span>
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="recommend-tag"
                onClick={() => handleTagClick(tag)}
              >
                {tag}
              </span>
            ))}
            <SyncOutlined className="refresh-icon" onClick={handleRefresh} />
            <DeleteOutlined
              className="prompt-clear-icon"
              onClick={() => onChange("")}
              title="清空"
            />
          </div>
        </div>
      )}
    </div>
  );
}
