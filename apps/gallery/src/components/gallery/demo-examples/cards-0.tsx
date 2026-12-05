"use client";
import { Button } from "@ofluent/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  InfoCard,
  TileCard,
} from "@ofluent/ui/card";
import Link from "next/link";

export default function Demo() {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="flex w-full flex-wrap items-start gap-4">
        <TileCard
          label="Getting started"
          desc="Build your first Fluent interface."
          src="HomeHeaderTiles/Header-WinUI.png"
          href="/demo/installation"
        />
        <div className="max-w-sm space-y-4">
          <InfoCard
            label="Button"
            desc="A control that responds to user input."
            src="ControlImages/Button.png"
            href="/demo/button"
          />
          <Card>
            <CardHeader className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1.5">
              <CardTitle>Fluent card</CardTitle>
              <CardDescription>
                A surface for related content and actions.
              </CardDescription>
              <div className="col-start-2 row-span-2 row-start-1 self-start justify-self-end">
                <Button variant="ghost" render={<Link href="/demo/button" />}>
                  View
                </Button>
              </div>
            </CardHeader>
            <Button>Continue</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
