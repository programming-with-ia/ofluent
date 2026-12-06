import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

const cardFocusClassNames =
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-2";

const cardInfoCardClassNames = clsxLite(
  cardFocusClassNames,
  "info-card hover:bg-card-transparent-hover active:bg-card-transparent-active relative flex h-24 items-start gap-4 border border-solid border-background rounded-lg p-2 bg-card-transparent max-[640px]:h-30",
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
  disabled?: boolean;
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
        "tile-card hover:bg-card-transparent-active active:bg-card-transparent relative grid h-43 grid-rows-[36px_minmax(0,1fr)] gap-4 border border-solid border-border rounded-lg p-6 bg-card outline-none flex-[0_0_232px]",
        className,
      )}
    >
      <div className="size-9 [&>svg]:size-full [&>svg]:text-4xl">
        {src ? (
          <Image
            src={`/${src.replace(/^\//, "")}`}
            width={36}
            height={36}
            alt=""
            className="size-full object-contain"
          />
        ) : (
          icon
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <span title={label} className="text-sm font-semibold text-foreground">
          {label}
        </span>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <SegoeIcon
        icon="OpenInNewWindow"
        className="absolute right-3 bottom-3 text-sm text-muted-foreground"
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
  disabled,
  className,
}: GalleryCardProps) {
  const content = (
    <>
      {src ? (
        <Image
          src={`/${src.replace(/^\//, "")}`}
          width={32}
          height={32}
          alt=""
          className="mt-3 ml-2 size-8 shrink-0 object-contain"
        />
      ) : (
        icon && (
          <div className="mt-3 ml-2 size-8 shrink-0 [&>svg]:size-full">
            {icon}
          </div>
        )
      )}
      <div className="min-w-0 flex-1 pt-3">
        <span className="block truncate text-sm font-semibold text-foreground">
          {label}
        </span>
        <p className="line-clamp-3 text-xs text-card-foreground">{desc}</p>
      </div>
    </>
  );
  return href && !disabled ? (
    <Link href={href} className={cn(cardInfoCardClassNames, className)}>
      {content}
    </Link>
  ) : (
    <div
      aria-disabled={disabled || undefined}
      className={cn(
        cardInfoCardClassNames,
        disabled &&
          "opacity-40 hover:bg-card-transparent active:bg-card-transparent",
        className,
      )}
    >
      {content}
    </div>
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
      className={cn(
        "grid grid-cols-1 gap-3 min-[640px]:grid-cols-[repeat(auto-fill,minmax(min(100%,300px),300px))]",
        className,
      )}
      style={style}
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
