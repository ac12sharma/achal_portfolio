import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowRight, Copy, Download, FileText, Github, Hash, Linkedin, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { profile } from "@/content/profile";
import { featuredProjects, hasCaseStudy } from "@/content/projects";
import { SHOW_TODOS } from "@/content/todo";
import { track } from "@/lib/analytics";
import { navSections } from "@/lib/nav";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const item =
  "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-foreground aria-selected:bg-primary/15 aria-selected:text-foreground";

/** ⌘K palette. Loaded on first open only, so it adds nothing to the initial bundle. */
const CommandMenu = ({ open, onOpenChange }: CommandMenuProps) => {
  const navigate = useNavigate();

  const run = (action: () => void) => () => {
    onOpenChange(false);
    action();
  };

  const goToSection = (id: string) => {
    if (window.location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    } else {
      navigate(`/#${id}`);
    }
  };

  const downloadCv = () => {
    track("cv_download", { location: "command_menu" });
    const a = document.createElement("a");
    a.href = profile.cv.href;
    a.download = profile.cv.downloadName;
    a.click();
  };

  const caseStudies = featuredProjects.filter((p) => hasCaseStudy(p) || SHOW_TODOS);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[300] bg-background/70 backdrop-blur-sm" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[18vh] z-[301] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
        >
          <DialogPrimitive.Title className="sr-only">Quick navigation</DialogPrimitive.Title>
          <Command label="Quick navigation" loop>
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search size={16} aria-hidden="true" className="text-muted-foreground" />
              <Command.Input
                placeholder="Jump to a section, project or action…"
                className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
            <Command.List className="max-h-[60vh] overflow-y-auto p-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">No results.</Command.Empty>
              <Command.Group heading="Sections">
                {navSections.map((s) => (
                  <Command.Item key={s.id} value={`section ${s.label}`} onSelect={run(() => goToSection(s.id))} className={item}>
                    <Hash size={15} aria-hidden="true" className="text-muted-foreground" />
                    {s.label}
                  </Command.Item>
                ))}
              </Command.Group>
              {caseStudies.length > 0 && (
                <Command.Group heading="Case studies">
                  {caseStudies.map((p) => (
                    <Command.Item key={p.slug} value={`case study ${p.title}`} onSelect={run(() => navigate(`/projects/${p.slug}`))} className={item}>
                      <FileText size={15} aria-hidden="true" className="text-muted-foreground" />
                      {p.title}
                      <ArrowRight size={14} aria-hidden="true" className="ml-auto text-muted-foreground" />
                    </Command.Item>
                  ))}
                </Command.Group>
              )}
              <Command.Group heading="Actions">
                <Command.Item value="download cv resume" onSelect={run(downloadCv)} className={item}>
                  <Download size={15} aria-hidden="true" className="text-muted-foreground" />
                  Download CV
                </Command.Item>
                <Command.Item
                  value="copy email"
                  onSelect={run(() => {
                    navigator.clipboard?.writeText(profile.email).catch(() => undefined);
                    track("email_copy", { location: "command_menu" });
                  })}
                  className={item}
                >
                  <Copy size={15} aria-hidden="true" className="text-muted-foreground" />
                  Copy email address
                </Command.Item>
                <Command.Item value="github" onSelect={run(() => window.open(profile.github, "_blank", "noopener"))} className={item}>
                  <Github size={15} aria-hidden="true" className="text-muted-foreground" />
                  Open GitHub
                </Command.Item>
                <Command.Item value="linkedin" onSelect={run(() => window.open(profile.linkedin, "_blank", "noopener"))} className={item}>
                  <Linkedin size={15} aria-hidden="true" className="text-muted-foreground" />
                  Open LinkedIn
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default CommandMenu;
