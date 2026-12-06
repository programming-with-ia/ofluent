import { Gallery } from "@/components/gallery/gallery";
import { GalleryShell } from "@/components/gallery/gallery-shell";

export default function Home() {
  return (
    <GalleryShell>
      <Gallery />
    </GalleryShell>
  );
}
