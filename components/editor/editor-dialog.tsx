"use client";

import type { ReactElement, ReactNode } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface EditorDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactElement;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  showCloseButton?: boolean;
  className?: string;
}

export function EditorDialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  showCloseButton = true,
  className,
}: EditorDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        showCloseButton={showCloseButton}
        className={cn(
          "gap-5 rounded-3xl border border-surface-border bg-surface/95 p-6 text-copy-primary shadow-2xl ring-0 backdrop-blur-xl sm:max-w-md [&>[data-slot=dialog-close]]:top-4 [&>[data-slot=dialog-close]]:right-4 [&>[data-slot=dialog-close]]:rounded-xl [&>[data-slot=dialog-close]]:text-copy-muted [&>[data-slot=dialog-close]]:hover:bg-subtle [&>[data-slot=dialog-close]]:hover:text-copy-primary",
          className
        )}
      >
        <DialogHeader className="gap-1.5 text-left">
          <DialogTitle className="text-lg font-semibold tracking-tight text-copy-primary">
            {title}
          </DialogTitle>
          {description ? (
            <DialogDescription className="text-sm leading-relaxed text-copy-muted">
              {description}
            </DialogDescription>
          ) : null}
        </DialogHeader>

        {children != null ? (
          <div className="text-sm text-copy-secondary">{children}</div>
        ) : null}

        {footer != null ? (
          <DialogFooter className="-mx-6 -mb-6 mt-1 rounded-b-3xl border-t border-surface-border bg-elevated/60 px-6 py-4">
            {footer}
          </DialogFooter>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export { DialogClose as EditorDialogClose };
