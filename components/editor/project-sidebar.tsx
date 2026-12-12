"use client";

import type { ReactNode } from "react";
import { FolderOpen, Plus, Users, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ProjectSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
  onNewProject?: () => void;
  myProjectsContent?: ReactNode;
  sharedProjectsContent?: ReactNode;
  className?: string;
}

interface EmptyProjectsStateProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function EmptyProjectsState({
  icon,
  title,
  description,
}: EmptyProjectsStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-surface-border bg-elevated/40 px-4 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-subtle/60">
        {icon}
      </div>
      <p className="text-sm font-medium text-copy-secondary">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-copy-muted">
        {description}
      </p>
    </div>
  );
}

export function ProjectSidebar({
  isOpen,
  onClose,
  onNewProject,
  myProjectsContent,
  sharedProjectsContent,
  className,
}: ProjectSidebarProps) {
  return (
    <aside
      aria-label="Projects sidebar"
      aria-hidden={!isOpen}
      inert={!isOpen || undefined}
      className={cn(
        "fixed top-16 bottom-3 left-3 z-40 flex w-72 flex-col rounded-2xl border border-surface-border bg-surface/90 text-copy-primary shadow-2xl backdrop-blur-md transition-all duration-200 ease-out",
        isOpen
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none -translate-x-[calc(100%+1rem)] opacity-0",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-surface-border px-4 py-3">
        <h2 className="text-sm font-semibold tracking-tight text-copy-primary">
          Projects
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close projects sidebar"
          className="rounded-xl text-copy-muted hover:bg-subtle hover:text-copy-primary"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      <Tabs
        defaultValue="my-projects"
        className="flex min-h-0 flex-1 flex-col gap-0"
      >
        <div className="px-3 pt-3">
          <TabsList className="grid h-9 w-full grid-cols-2 rounded-xl bg-elevated p-1">
            <TabsTrigger
              value="my-projects"
              className="rounded-lg text-xs font-medium text-copy-muted transition-colors data-active:bg-subtle data-active:text-copy-primary dark:data-active:border-surface-border dark:data-active:bg-subtle dark:data-active:text-copy-primary"
            >
              My Projects
            </TabsTrigger>
            <TabsTrigger
              value="shared"
              className="rounded-lg text-xs font-medium text-copy-muted transition-colors data-active:bg-subtle data-active:text-copy-primary dark:data-active:border-surface-border dark:data-active:bg-subtle dark:data-active:text-copy-primary"
            >
              Shared
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="min-h-0 flex-1 px-3 py-3">
          <TabsContent value="my-projects" className="mt-0">
            {myProjectsContent ?? (
              <EmptyProjectsState
                icon={
                  <FolderOpen
                    className="h-8 w-8 text-copy-faint"
                    aria-hidden="true"
                  />
                }
                title="No projects yet"
                description="Create a new project to start designing your system architecture."
              />
            )}
          </TabsContent>

          <TabsContent value="shared" className="mt-0">
            {sharedProjectsContent ?? (
              <EmptyProjectsState
                icon={
                  <Users
                    className="h-8 w-8 text-copy-faint"
                    aria-hidden="true"
                  />
                }
                title="No shared projects"
                description="Projects shared with you by collaborators will appear here."
              />
            )}
          </TabsContent>
        </ScrollArea>
      </Tabs>

      <div className="border-t border-surface-border p-3">
        <Button
          type="button"
          onClick={onNewProject}
          className="h-9 w-full rounded-xl font-medium"
        >
          <Plus className="size-4" aria-hidden="true" />
          New Project
        </Button>
      </div>
    </aside>
  );
}
