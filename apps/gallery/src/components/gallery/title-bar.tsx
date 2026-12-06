"use client";
import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import * as TitleBar from "@ofluent/ui/title-bar";
import Image from "next/image";
import { useTheme } from "next-themes";

export function GalleryTitleBar({ onMenuClick }: { onMenuClick: () => void }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <TitleBar.Root className="h-12">
      <Button
        variant="ghost"
        size="icon"
        className="mr-2 min-[701px]:hidden"
        aria-label="Toggle navigation"
        onClick={onMenuClick}
      >
        <SegoeIcon icon="GlobalNavigationButton" />
      </Button>
      <TitleBar.Icon className="shrink-0">
        <Image
          src="/ofluent-logo.png"
          alt=""
          width={20}
          height={20}
          unoptimized
        />
      </TitleBar.Icon>
      <TitleBar.Title>OFluent Gallery</TitleBar.Title>
      <TitleBar.Buttons>
        <Button
          variant="ghost"
          className="w-12 rounded-none px-4 text-foreground/90"
          aria-label="Toggle light and dark theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <SegoeIcon icon="Light" />
        </Button>
        <div
          aria-hidden="true"
          className="flex self-stretch max-[700px]:hidden"
        >
          <span className="inline-flex w-12 items-center justify-center hover:bg-card-transparent">
            <SegoeIcon icon="ChromeMinimize" className="text-[10px]" />
          </span>
          <span className="inline-flex w-12 items-center justify-center hover:bg-card-transparent">
            <SegoeIcon icon="ChromeRestore" className="text-[10px]" />
          </span>
          <span className="inline-flex w-12 items-center justify-center hover:bg-destructive">
            <SegoeIcon icon="ChromeClose" className="text-[10px]" />
          </span>
        </div>
      </TitleBar.Buttons>
    </TitleBar.Root>
  );
}
