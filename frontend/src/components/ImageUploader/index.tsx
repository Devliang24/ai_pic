import { Upload } from "antd";
import { InboxOutlined, PictureOutlined } from "@ant-design/icons";

interface Props {
  fileUrl?: string;
  onUpload: (file: File) => void;
  compact?: boolean;
  label?: string;
  hint?: string;
}

export default function ImageUploader({ fileUrl, onUpload, compact, label, hint }: Props) {
  if (compact) {
    return (
      <div className="compact-uploader">
        <Upload
          multiple={false}
          showUploadList={false}
          beforeUpload={(file) => {
            onUpload(file);
            return false;
          }}
        >
          <div className="compact-upload-box">
            <PictureOutlined className="compact-upload-icon" />
            <div className="compact-upload-text">{label || "上传参考图"}</div>
            <div className="compact-upload-hint">{hint || "支持 JPG/PNG"}</div>
          </div>
        </Upload>
        {fileUrl && (
          <div className="compact-preview">
            <img src={fileUrl} alt="preview" />
          </div>
        )}
      </div>
    );
  }

  return (
    <Upload.Dragger
      multiple={false}
      showUploadList={false}
      beforeUpload={(file) => {
        onUpload(file);
        return false;
      }}
      style={{ background: "transparent", border: "none" }}
    >
      {fileUrl ? (
        <img src={fileUrl} alt="upload" style={{ width: "100%", maxHeight: 160, objectFit: "cover" }} />
      ) : (
        <>
          <p className="ant-upload-drag-icon">
            <PictureOutlined />
          </p>
          <p className="ant-upload-text">{label || "请添加原图"}</p>
          <p className="ant-upload-hint">{hint || "历史创作"}</p>
        </>
      )}
    </Upload.Dragger>
  );
}
