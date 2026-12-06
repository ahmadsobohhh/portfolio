import { LogoArt } from "@/components/LogoArt";
import { experiences } from "@/content";
import type { CSSProperties } from "react";

export const Experience = () => {
  return (
    <section id="experience" className="site-shell scroll-mt-20 py-20 md:py-32">
      <div className="section-heading">
        <h2 className="section-title">Experience</h2>
      </div>

      <ul className="company-grid">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.period}`} id={experience.anchor} className="scroll-mt-24">
            <a
              href={experience.website}
              target="_blank"
              rel="noreferrer"
              className="company-card experience-card group"
              aria-label={`${experience.company}: ${experience.role}, ${experience.period}`}
            >
              <div
                className={`logo-stage experience-logo-stage${experience.whiteLogo ? " white-logo" : ""}`}
                style={{ "--brand-background": experience.brandBackground } as CSSProperties}
              >
                <LogoArt id={experience.logo} />
              </div>

              <div className="company-card-copy">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight">{experience.company}</h3>
                  <span className="external-arrow" aria-hidden="true">↗</span>
                </div>
                <p className="mt-2 text-sm text-foreground/90">{experience.role}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {experience.period}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
