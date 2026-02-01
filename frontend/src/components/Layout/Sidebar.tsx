import { NavLink } from "react-router-dom";
import {
  PictureOutlined,
  VideoCameraOutlined,
  AppstoreOutlined,
  FolderOutlined,
  UserOutlined,
} from "@ant-design/icons";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-item sidebar-logo-item">
        <div className="sidebar-logo-text">CC</div>
      </div>
      <NavLink className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`} to="/">
        <PictureOutlined />
        <div>图片<br />创作</div>
      </NavLink>
      <NavLink className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`} to="/video">
        <VideoCameraOutlined />
        <div>视频<br />创作</div>
      </NavLink>
      <NavLink className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`} to="/gallery">
        <AppstoreOutlined />
        <div>作品<br />集</div>
      </NavLink>
      <NavLink className={({ isActive }) => `sidebar-item ${isActive ? "active" : ""}`} to="/assets">
        <FolderOutlined />
        <div>资产</div>
      </NavLink>
      <NavLink
        className={({ isActive }) => `sidebar-item sidebar-item-bottom ${isActive ? "active" : ""}`}
        to="/me"
      >
        <UserOutlined />
        <div>我的</div>
      </NavLink>
    </aside>
  );
}
