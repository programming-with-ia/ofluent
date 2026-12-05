"use client";

import { Pivot, Tabs, TabsContent } from "@ofluent/ui/tabs";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  return (
    <Showcase.PreviewMain className="px-6 py-6">
      <Tabs defaultValue="pink" className="w-[400px]">
        <Pivot.TabsList>
          <Pivot.TabsTrigger value="pink">Pink</Pivot.TabsTrigger>
          <Pivot.TabsTrigger value="plum">Plum</Pivot.TabsTrigger>
          <Pivot.TabsTrigger value="powderblue">PowderBlue</Pivot.TabsTrigger>
        </Pivot.TabsList>
        <TabsContent value="pink">`Pink` is the current-tab</TabsContent>
        <TabsContent value="plum">`Plum` is the current-tab</TabsContent>
        <TabsContent value="powderblue">
          `PowderBlue` is the current-tab
        </TabsContent>
      </Tabs>
    </Showcase.PreviewMain>
  );
}
