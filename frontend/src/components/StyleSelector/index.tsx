import { useState } from "react";
import { Tag } from "antd";
import { ReloadOutlined } from "@ant-design/icons";

const ALL_STYLES = [
  "粘土蛋糕师", "逃离庄园", "未来战役", "怪诞虚实",
  "赛博朋克", "水墨山水", "梦幻森林", "复古油画",
  "日系清新", "哥特风格", "卡通动漫", "电影质感",
];

interface Props {
  value?: string;
  onChange: (v: string) => void;
}

export default function StyleSelector({ value, onChange }: Props) {
  const [startIndex, setStartIndex] = useState(0);
  const displayStyles = ALL_STYLES.slice(startIndex, startIndex + 4);

  const handleRefresh = () => {
    const nextIndex = (startIndex + 4) % ALL_STYLES.length;
    setStartIndex(nextIndex);
  };

  return (
    <>
      {displayStyles.map((s) => (
        <Tag
          key={s}
          className={`style-tag ${value === s ? "active" : ""}`}
          onClick={() => onChange(s)}
        >
          {s}
        </Tag>
      ))}
      <ReloadOutlined className="refresh-icon" onClick={handleRefresh} />
    </>
  );
}
