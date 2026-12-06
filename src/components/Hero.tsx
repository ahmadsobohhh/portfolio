import { Fragment, type MouseEvent } from "react";
import { SpaceBackground } from "@/components/SpaceBackground";

// Each name links to its card in #experience (ids come from `anchor` in content.ts).
const companies = [
  { name: "Tesla", anchor: "tesla" },
  { name: "Nokia", anchor: "nokia" },
  { name: "Ciena", anchor: "ciena" },
  { name: "Ford", anchor: "ford" },
];

/** Smooth-scroll to the company's card, then spotlight it (soft white ring + logo replay). */
const jumpToCompany = (event: MouseEvent<HTMLAnchorElement>, anchor: string) => {
  const target = document.getElementById(anchor);
  const card = target?.querySelector<HTMLElement>(".company-card");
  if (!target || !card) return; // fall back to the plain #hash jump

  event.preventDefault();
  history.replaceState(null, "", `#${anchor}`);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });

  let fired = false;
  const spotlight = () => {
    if (fired) return;
    fired = true;
    card.classList.remove("is-spotlit");
    void card.offsetWidth; // restart the animation if the same name is clicked twice
    card.classList.add("is-spotlit");
    window.setTimeout(() => card.classList.remove("is-spotlit"), 2600);
  };

  // Light it up once the scroll settles; the timeout covers browsers without `scrollend`
  // and the case where the card is already in place (no scroll happens).
  window.addEventListener("scrollend", spotlight, { once: true });
  window.setTimeout(spotlight, reduceMotion ? 0 : 1100);
};

export const Hero = () => {
  return (
    <section className="hero-section">
      <SpaceBackground />
      <div className="hero-content site-shell">
        <div className="hero-copy">
          <h1 className="fade-up whitespace-nowrap text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[0.95]">
            Ahmad Soboh
          </h1>

          <p className="fade-up fade-up-delay-1 font-serif text-base leading-relaxed text-foreground/80 md:text-[1.15rem]">
            I’m a student at the University of Ottawa studying Software Engineering, graduating
            December 2027.
            <span className="mt-2 block">
              I’ve interned at{" "}
              {companies.map(({ name, anchor }, index) => (
                <Fragment key={anchor}>
                  <a
                    href={`#${anchor}`}
                    className="hero-company"
                    onClick={(event) => jumpToCompany(event, anchor)}
                    aria-label={`${name} — jump to my ${name} experience`}
                  >
                    {name}
                  </a>
                  {index < companies.length - 2 ? ", " : index === companies.length - 2 ? ", and " : "."}
                </Fragment>
              ))}
            </span>
          </p>

          <div className="fade-up fade-up-delay-2 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
            <a
              href="https://github.com/ahmadsobohhh"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-icon-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a href="mailto:ahsoboh@outlook.com" className="link-line">
              ahsoboh@outlook.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
