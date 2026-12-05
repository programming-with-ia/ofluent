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
  DialogTitleBar,
  DialogTrigger,
} from "@ofluent/ui/dialog";

export default function Demo() {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="secondary" />}>
        Edit Profile
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogTitleBar title="titlebar" />
        <DialogBody>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum id
              aut
            </DialogDescription>
          </DialogHeader>
        </DialogBody>
        <DialogFooter stretch={false}>
          <DialogClose render={<Button className="min-w-24" />}>Save</DialogClose>
          <DialogClose render={<Button className="min-w-24" variant="secondary" />}>
            Cancel
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
