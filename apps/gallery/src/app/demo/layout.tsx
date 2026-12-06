import { GalleryShell } from "@/components/gallery/gallery-shell";

export default function DemoLayout({ children }: LayoutProps<"/demo">) {
  return <GalleryShell>{children}</GalleryShell>;
}
