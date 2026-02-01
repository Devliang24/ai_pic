import { Modal } from "antd";

interface Props {
  open: boolean;
  images: string[];
  index: number;
  onClose: () => void;
}

export default function ImagePreviewModal({ open, images, index, onClose }: Props) {
  const url = images[index];
  return (
    <Modal open={open} onCancel={onClose} footer={null} width={720}>
      {url && <img src={url} alt="preview" style={{ width: "100%" }} />}
    </Modal>
  );
}
