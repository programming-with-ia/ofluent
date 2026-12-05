"use client";

import { Button } from "@ofluent/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ofluent/ui/dialog";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  return (
    <Showcase.PreviewMain>
      <Dialog>
        <DialogTrigger render={<Button variant="secondary" />}>
          Edit Profile
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogBody>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Dialog open/close animations are currently under development in
                the meta layer.
              </DialogDescription>
            </DialogHeader>
            <div className="">&lt;content&gt;</div>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button />}>Save</DialogClose>
            <DialogClose render={<Button variant="secondary" />}>
              Cancel
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Showcase.PreviewMain>
  );
}
