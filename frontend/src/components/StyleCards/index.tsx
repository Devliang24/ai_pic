interface StyleOption {
  name: string;
  image: string;
}

const STYLE_OPTIONS: StyleOption[] = [
  { name: "随机盲盒", image: "https://placehold.co/60x60?text=🎲" },
  { name: "吧唧", image: "https://placehold.co/60x60?text=🐱" },
  { name: "吉卜力", image: "https://placehold.co/60x60?text=🎬" },
  { name: "灵魂画手", image: "https://placehold.co/60x60?text=✏️" },
];

interface Props {
  value?: string;
  onChange: (v: string) => void;
}

export default function StyleCards({ value, onChange }: Props) {
  return (
    <div className="style-cards-grid">
      {STYLE_OPTIONS.map((opt) => (
        <div
          key={opt.name}
          className={`style-card ${value === opt.name ? "active" : ""}`}
          onClick={() => onChange(opt.name)}
        >
          <img src={opt.image} alt={opt.name} />
          <span>{opt.name}</span>
        </div>
      ))}
    </div>
  );
}
