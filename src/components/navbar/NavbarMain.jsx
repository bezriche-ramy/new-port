import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { BsDownload } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { closeMenu, openMenu } from "../../state/menuSlice";
import { gsap } from "../../lib/gsap";
import { getLenis, scrollToSection } from "../../lib/scroll";
import {
  availabilityLink,
  mobileMenuStatus,
  navigationLinks,
  navigationOffset,
} from "../../lib/navigation";
import ThemeToggle from "../ThemeToggle";

const NavbarMain = () => {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.menu.menuOpen);
  const barRef = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const topRowRef = useRef(null);
  const utilityRef = useRef(null);
  const closeButtonRef = useRef(null);
  const linkRefs = useRef([]);
  const menuTimelineRef = useRef(null);
  const linksRef = useRef(null);
  const linkButtonRefs = useRef({});
  const [activeSection, setActiveSection] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    if (!barRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.1 }
      );
    }, barRef);

    return () => ctx.revert();
  }, []);

  // Track which section is under the top third of the screen.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const probe = window.innerHeight * 0.35;
      let current = null;

      navigationLinks.forEach(({ section }) => {
        const element = document.getElementById(section);
        if (!element) return;
        const rect = element.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) current = section;
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = navigationLinks[navigationLinks.length - 1].section;

      setActiveSection(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("app:layout-updated", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("app:layout-updated", schedule);
    };
  }, []);

  const measureIndicator = useCallback(() => {
    const button = activeSection && linkButtonRefs.current[activeSection];
    if (!button) {
      setIndicator((previous) => ({ ...previous, visible: false }));
      return;
    }
    setIndicator({ left: button.offsetLeft, width: button.offsetWidth, visible: true });
  }, [activeSection]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    window.addEventListener("resize", measureIndicator);
    document.fonts?.ready.then(measureIndicator);
    return () => window.removeEventListener("resize", measureIndicator);
  }, [measureIndicator]);

  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return undefined;

    const ctx = gsap.context(() => {
      const animatedLinks = linkRefs.current.filter(Boolean);
      const animatedBlocks = [topRowRef.current, utilityRef.current].filter(Boolean);

      gsap.set(overlayRef.current, {
        display: "none",
        autoAlpha: 0,
        pointerEvents: "none",
      });
      gsap.set(animatedLinks, { y: 52, autoAlpha: 0 });
      gsap.set(animatedBlocks, { y: 24, autoAlpha: 0 });

      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          gsap.set(overlayRef.current, { display: "none", pointerEvents: "none" });
        },
      });

      tl.set(overlayRef.current, { display: "flex", pointerEvents: "auto" })
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.24, ease: "power2.out" }, 0)
        .fromTo(
          panelRef.current,
          { clipPath: "inset(0 0 100% 0)", yPercent: -4, scale: 0.985 },
          {
            clipPath: "inset(0 0 0% 0)",
            yPercent: 0,
            scale: 1,
            duration: 0.62,
            ease: "power4.out",
          },
          0
        )
        .to(animatedBlocks, { y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.06 }, 0.08)
        .to(
          animatedLinks,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.44,
            stagger: 0.06,
            ease: "power3.out",
          },
          0.14
        );

      menuTimelineRef.current = tl;
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    const timeline = menuTimelineRef.current;
    if (!timeline) return undefined;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
      timeline.play(0);
      closeButtonRef.current?.focus();
      return () => {
        document.body.style.overflow = "";
      };
    }

    document.body.style.overflow = "";
    lenis?.start();
    timeline.reverse();

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        dispatch(closeMenu());
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event) => {
      if (event.matches) {
        dispatch(closeMenu());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener?.("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener?.("change", handleViewportChange);
    };
  }, [dispatch, menuOpen]);

  const handleToggleMenu = () => {
    dispatch(menuOpen ? closeMenu() : openMenu());
  };

  const handleMobileNavigation = (section) => {
    scrollToSection(section, { offset: navigationOffset });
    dispatch(closeMenu());
  };

  return (
    <>
      <nav
        ref={barRef}
        aria-label="Navigation principale"
        className="fixed inset-x-0 top-0 z-[100] px-4 pt-3 md:px-6 md:pt-4"
        style={{ opacity: 0 }}
      >
        <div
          className="theme-soft-panel mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full p-1.5 md:p-2"
          style={{ boxShadow: "0 12px 32px -18px rgb(var(--shadow-rgb) / 0.35)" }}
        >
          <button
            type="button"
            onClick={() => scrollToSection("hero", { offset: 0 })}
            className="flex select-none items-center gap-3 rounded-full pr-2"
            aria-label="Retour à l’accueil"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold tracking-tight text-white">
              RB
            </span>
            <span className="hidden text-sm font-semibold text-text-primary min-[380px]:block lg:hidden xl:block">
              Ramy Bezriche
            </span>
          </button>

          <div ref={linksRef} className="relative hidden items-center lg:flex">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 rounded-full bg-accent/10 transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none"
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.visible ? 1 : 0,
              }}
            />
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.section;
              return (
                <button
                  type="button"
                  key={link.section}
                  ref={(node) => {
                    linkButtonRefs.current[link.section] = node;
                  }}
                  onClick={() =>
                    scrollToSection(link.section, { offset: navigationOffset })
                  }
                  aria-current={isActive ? "location" : undefined}
                  className={`relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    isActive
                      ? "font-medium text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href={availabilityLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90 lg:inline-flex"
            >
              <BsDownload className="text-base" aria-hidden="true" />
              {availabilityLink.label}
            </a>

            <button
              type="button"
              onClick={handleToggleMenu}
              className="inline-flex h-10 items-center gap-3 rounded-full bg-accent pl-4 pr-3.5 text-white transition-opacity duration-300 hover:opacity-90 lg:hidden"
              aria-label="Ouvrir ou fermer le menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <span className="text-xs font-medium">
                {menuOpen ? "Fermer" : "Menu"}
              </span>
              <span className="relative block h-3 w-4">
                <span
                  className="absolute left-0 top-0 block h-[1.5px] w-full bg-current transition-all duration-300"
                  style={{
                    transform: menuOpen
                      ? "translateY(5px) rotate(45deg)"
                      : "translateY(0px)",
                  }}
                />
                <span
                  className="absolute left-0 top-[5px] block h-[1.5px] w-full bg-current transition-all duration-300"
                  style={{ opacity: menuOpen ? 0 : 1 }}
                />
                <span
                  className="absolute left-0 top-[10px] block h-[1.5px] w-full bg-current transition-all duration-300"
                  style={{
                    transform: menuOpen
                      ? "translateY(-5px) rotate(-45deg)"
                      : "translateY(0px)",
                  }}
                />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <div
        ref={overlayRef}
        id="mobile-navigation"
        className="fixed inset-0 z-[99] hidden lg:hidden"
        style={{ backgroundColor: "rgb(var(--shadow-rgb) / 0.46)" }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          className="relative flex min-h-full w-full flex-col overflow-hidden px-6 pb-8 pt-5"
          style={{ background: "var(--panel-gradient), var(--bg-primary)" }}
        >
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgb(var(--hero-grid-rgb) / 0.24) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--hero-grid-rgb) / 0.24) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div
            className="absolute left-[-12%] top-[12%] h-56 w-56 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--accent-rgb) / 0.16) 0%, transparent 68%)",
            }}
          />
          <div
            className="absolute right-[-8%] bottom-[16%] h-64 w-64 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgb(var(--accent-secondary-rgb) / 0.14) 0%, transparent 68%)",
            }}
          />

          <div
            ref={topRowRef}
            className="relative z-10 flex items-center justify-between border-b border-border-subtle pb-4"
          >
            <button
              type="button"
              onClick={() => handleMobileNavigation("hero")}
              className="select-none"
              aria-label="Retour à l’accueil"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold tracking-tight text-white">
                RB
              </span>
            </button>

            <div className="flex items-center gap-3">
              <ThemeToggle />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => dispatch(closeMenu())}
                className="inline-flex h-10 items-center gap-3 rounded-full border border-border-medium px-4 text-sm text-text-primary transition-colors duration-300 hover:border-accent"
              >
                Fermer
                <span className="relative block h-3 w-3">
                  <span className="absolute left-0 top-[5px] block h-[1.5px] w-full rotate-45 bg-text-primary" />
                  <span className="absolute left-0 top-[5px] block h-[1.5px] w-full -rotate-45 bg-text-primary" />
                </span>
              </button>
            </div>
          </div>

          <div className="relative z-10 flex flex-1 items-center py-10">
            <div className="w-full">
              {navigationLinks.map((link, index) => (
                <div
                  key={link.section}
                  ref={(node) => {
                    linkRefs.current[index] = node;
                  }}
                  className="border-b border-border-subtle/70 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => handleMobileNavigation(link.section)}
                    aria-current={activeSection === link.section ? "location" : undefined}
                    className="group flex w-full items-center justify-between gap-5 py-5 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-code text-[11px] text-text-tertiary">
                        {link.num}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.75rem,8vw,4.6rem)] leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent ${
                          activeSection === link.section ? "text-accent" : "text-text-primary"
                        }`}
                      >
                        {link.label}
                      </span>
                    </div>
                    <span className="shrink-0 font-code text-xs text-text-tertiary transition-transform duration-300 group-hover:translate-x-1 group-hover:text-text-primary">
                      -&gt;
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={utilityRef}
            className="relative z-10 border-t border-border-subtle pt-5"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-code text-[10px] uppercase tracking-[0.26em] text-text-tertiary">
                  Candidat à un master en France
                </p>
                <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-text-secondary">
                  {mobileMenuStatus}
                </p>
              </div>

              <a
                href={availabilityLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start whitespace-nowrap rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-opacity duration-300 hover:opacity-90"
              >
                <BsDownload className="text-base" aria-hidden="true" />
                {availabilityLink.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarMain;
