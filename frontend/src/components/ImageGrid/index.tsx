import ImageCard from "../ImageCard";

interface Props {
  images: string[];
  onPreview: (index: number) => void;
}

export default function ImageGrid({ images, onPreview }: Props) {
  return (
    <div className="image-grid">
      {images.map((url, i) => (
        <ImageCard
          key={url + i}
          url={url}
          onPreview={() => onPreview(i)}
        />
      ))}
    </div>
  );
}
