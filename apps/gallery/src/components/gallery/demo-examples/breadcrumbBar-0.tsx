"use client";
import { BreadcrumbBar } from "@ofluent/ui/breadcrumb-bar";

export default function Demo() {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <BreadcrumbBar
        aria-label="Component documentation"
        items={[
          { id: "home", label: "Home", href: "/demo" },
          { id: "components", label: "Components", href: "/demo/all" },
          { id: "breadcrumb", label: "BreadcrumbBar" },
        ]}
      />
    </div>
  );
}
