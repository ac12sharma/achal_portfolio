import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, MapPin } from "lucide-react";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { track } from "@/lib/analytics";

const profiles = [
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
];

const ContactSection = () => {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
      track("email_copy", { location: "contact" });
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[65ch] text-lead text-muted-foreground">
        I'm looking for graduate software engineering roles. The quickest way to reach me is email.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="break-all font-heading text-[clamp(1.375rem,3.2vw,2.25rem)] font-semibold text-foreground underline decoration-primary/40 decoration-2 underline-offset-8 transition-colors hover:decoration-primary"
        >
          {profile.email}
        </a>
        <Button type="button" variant="outline" size="sm" onClick={copy} className="gap-1.5">
          {status === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {status === "copied" ? "Copied" : "Copy email"}
        </Button>
        <span className="sr-only" role="status" aria-live="polite">
          {status === "copied" ? "Email address copied to clipboard" : status === "failed" ? "Couldn't copy; select the address instead" : ""}
        </span>
      </div>

      <p className="mt-6 inline-flex items-center gap-2 text-foreground">
        <MapPin size={16} aria-hidden="true" className="text-primary" />
        {profile.availability}
      </p>

      <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        {profiles.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon size={17} aria-hidden="true" />
              {label}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
        <li>
          <a
            href={profile.cv.href}
            download={profile.cv.downloadName}
            data-track="cv_download"
            data-track-location="contact"
            className="inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Download size={17} aria-hidden="true" />
            Download CV (PDF)
          </a>
        </li>
      </ul>
    </Section>
  );
};

export default ContactSection;
