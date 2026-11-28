import type { ReactNode } from "react";

export default function EventsLayout({ children, preview }: { children: ReactNode; preview: ReactNode }) {
  return <>{children}{preview}</>;
}
