import type { PropsWithChildren } from "react";

export default function ContentLayout({ children }: PropsWithChildren) {
  return <div className="content-layout">{children}</div>;
}
