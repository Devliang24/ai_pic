interface Props {
  url: string;
  onPreview?: () => void;
}

export default function ImageCard({ url, onPreview }: Props) {
  return (
    <div className="image-card">
      <div className="image-card-badge">AI生成</div>
      <img src={url} alt="result" onClick={onPreview} />
    </div>
  );
}
