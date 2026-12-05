import { notFound } from "next/navigation";
import { Suspense } from "react";
import { pageIds } from "@/components/gallery/catalog";
import { Gallery } from "@/components/gallery/gallery";

export function generateStaticParams() {
  return pageIds
    .filter((id) => id !== "home")
    .map((component) => ({ component }));
}
export default function ComponentRoute({
  params,
}: PageProps<"/demo/[component]">) {
  return (
    <Suspense
      fallback={
        <output className="block p-6 text-sm text-muted-foreground">
          Loading gallery…
        </output>
      }
    >
      <ComponentContent params={params} />
    </Suspense>
  );
}

async function ComponentContent({
  params,
}: Pick<PageProps<"/demo/[component]">, "params">) {
  const { component } = await params;
  if (!pageIds.includes(component)) notFound();
  return <Gallery key={component} page={component} />;
}
