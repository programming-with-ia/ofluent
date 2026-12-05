import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

const cardFocusClassNames =
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-2";

const cardInfoCardClassNames = clsxLite(
  cardFocusClassNames,
  "info-card hover:bg-card-transparent-hover active:bg-card-transparent-active relative flex min-h-22 items-center gap-6 border border-solid border-background rounded-sm py-3.5 px-5 bg-card-transparent",
);

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="card"
      className={cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-lg border p-6 shadow-sm",
        className,
      )}
    />
  );
}
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="card-header"
      className={cn("flex flex-col gap-1.5", className)}
    />
  );
}
export function CardTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
    />
  );
}
export function CardDescription({
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
    />
  );
}
export function CardContent(props: ComponentProps<"div">) {
  return <div {...props} data-slot="card-content" />;
}
export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
    />
  );
}
export type GalleryCardProps = {
  label: string;
  desc: string;
  src?: string;
  icon?: ReactNode;
  href?: string;
  className?: string;
};
export function TileCard({
  label,
  desc,
  src,
  icon,
  href = "/demo",
  className,
}: GalleryCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        cardFocusClassNames,
        "tile-card hover:bg-card-transparent-active active:bg-card-transparent relative flex min-h-55.5 flex-col gap-1 border border-solid border-border rounded-[7px] p-6 bg-card outline-none flex-[0_0_224px]",
        className,
      )}
    >
      {src ? (
        <Image
          src={`/${src.replace(/^\//, "")}`}
          width={56}
          height={56}
          alt=""
          className="size-14 object-contain"
        />
      ) : (
        icon
      )}
      <span title={label} className="mt-3 truncate text-lg leading-snug">
        {label}
      </span>
      <p className="text-xs text-card-foreground">{desc}</p>
      <SegoeIcon
        icon="OpenInNewWindow"
        className="absolute right-3 bottom-3 text-sm"
      />
    </Link>
  );
}
export function InfoCard({
  label,
  desc,
  src,
  icon,
  href,
  className,
}: GalleryCardProps) {
  const content = (
    <>
      {src ? (
        <Image
          src={`/${src.replace(/^\//, "")}`}
          width={48}
          height={48}
          alt=""
          className="size-12 shrink-0 object-contain"
        />
      ) : (
        icon
      )}
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <p className="text-xs text-card-foreground">{desc}</p>
      </div>
    </>
  );
  return href ? (
    <Link href={href} className={cn(cardInfoCardClassNames, className)}>
      {content}
    </Link>
  ) : (
    <div className={cn(cardInfoCardClassNames, className)}>{content}</div>
  );
}
export function InfoCards({
  label,
  cards,
  className,
  style,
  ...props
}: ComponentProps<"div"> & { label?: string; cards: GalleryCardProps[] }) {
  const grid = (
    <div
      {...props}
      className={cn("grid gap-3", className)}
      style={{
        gridTemplateColumns:
          "repeat(auto-fill, minmax(min(100%, 22.4rem), 22.4rem))",
        ...style,
      }}
    >
      {cards.map((card) => (
        <InfoCard key={card.label} {...card} />
      ))}
    </div>
  );

  return label ? (
    <section>
      <h2 className="sticky top-0 z-10 bg-card pt-6 pb-4 text-lg font-medium">
        {label}
      </h2>
      {grid}
    </section>
  ) : (
    grid
  );
}
