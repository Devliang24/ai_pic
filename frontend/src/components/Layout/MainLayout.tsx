import type { PropsWithChildren } from "react";
import Sidebar from "./Sidebar";

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">{children}</main>
    </div>
  );
}
