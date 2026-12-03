import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { navSections } from "@/lib/nav";

const socialLinks = [
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
  { icon: Github, href: profile.github, label: "GitHub" },
  { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
];

const Footer = () => (
  <footer className="border-t border-border py-10 relative z-10">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
        <div className="text-center md:text-left">
          <a href="/" className="font-heading text-xl font-bold text-foreground">
            AS<span className="sr-only"> — Achal Sharma, home</span>
          </a>
          <p className="text-xs text-muted-foreground mt-1">
            Full-stack engineer · Dublin
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navSections.map((link) => (
            <a
              key={link.id}
              href={`/#${link.id}`}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-border/50 pt-6 text-center">
        <p className="text-xs text-muted-foreground">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Achal Sharma · Built with React &amp; Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
