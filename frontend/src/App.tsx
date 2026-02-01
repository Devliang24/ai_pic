import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout";
import HomePage from "./pages/Home";
import VideoPage from "./pages/Video";
import GalleryPage from "./pages/Gallery";
import AssetsPage from "./pages/Assets";
import MePage from "./pages/Me";
import "./App.css";

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/video" element={<VideoPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/me" element={<MePage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </MainLayout>
  );
}
