import { Button } from "antd";

interface Props {
  selectedCount: number;
}

export default function BatchActions({ selectedCount }: Props) {
  return (
    <div className="batch-bar">
      已选中: {selectedCount} 张
      <Button size="small">批量下载</Button>
      <Button size="small">批量收藏</Button>
    </div>
  );
}
