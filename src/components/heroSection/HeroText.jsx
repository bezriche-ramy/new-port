import { useEffect, useMemo, useRef, useState } from "react";
import { BsArrowRight, BsSend } from "react-icons/bs";
import { gsap } from "../../lib/gsap";
import MagneticButton from "../MagneticButton";
import { scrollToSection } from "../../lib/scroll";

const roles = [
  "Élève ingénieur en informatique (cybersécurité)",
  "Développeur web full stack",
  "Freelance pour des clients en France",
  "Futur étudiant en master génie logiciel",
];

const HeroText = () => {
  const wrapperRef = useRef(null);
  const firstLineRefs = useRef([]);
  const lastLineRefs = useRef([]);
  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const firstNameChars = useMemo(() => "Ramy".split(""), []);
  const lastNameChars = useMemo(() => "Bezriche".split(""), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const allChars = [...firstLineRefs.current, ...lastLineRefs.current].filter(Boolean);

      gsap.fromTo(
        allChars,
        { y: 120, rotateX: -90, opacity: 0, scale: 0.8 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "back.out(1.4)",
          stagger: {
            each: 0.04,
            from: "start",
          },
          delay: 0.1,
        }
      );

      gsap.fromTo(
        ".hero-reveal",
        { y: 50, opacity: 0, filter: "blur(4px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          delay: 0.5,
        }
      );
    }, wrapperRef);

    const interval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!roleRef.current) {
      return;
    }

    gsap.fromTo(
      roleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    );
  }, [roleIndex]);

  return (
    <div ref={wrapperRef} style={{ perspective: "1000px" }}>
      <div className="hero-reveal mb-6">
        <span
          ref={roleRef}
          className="inline-block text-sm font-medium tracking-wide text-accent md:text-base"
        >
          {roles[roleIndex]}
        </span>
      </div>

      <h1 className="font-display text-hero leading-[0.88] tracking-tighter">
        <span className="block overflow-hidden pb-2">
          {firstNameChars.map((char, index) => (
            <span
              key={`first-${index}`}
              ref={(element) => {
                firstLineRefs.current[index] = element;
              }}
              className="inline-block will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char}
            </span>
          ))}
        </span>
        <span className="block overflow-hidden pb-2">
          {lastNameChars.map((char, index) => (
            <span
              key={`last-${index}`}
              ref={(element) => {
                lastLineRefs.current[index] = element;
              }}
              className="inline-block will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char}
            </span>
          ))}
          <span
            ref={(element) => {
              lastLineRefs.current[lastNameChars.length] = element;
            }}
            className="inline-block text-accent will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            .
          </span>
        </span>
      </h1>

      <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-text-secondary md:mt-8 md:text-lg">
        Étudiant en cinquième année d&apos;ingénieur d&apos;État en informatique à
        l&apos;USTHB (Alger). Je crée des applications web utiles, de l&apos;idée
        jusqu&apos;à la mise en ligne, et je travaille en freelance pour des clients
        en France.
      </p>

      <div className="hero-reveal mt-8 flex flex-col gap-3 md:flex-row md:gap-4">
        <MagneticButton strength={0.3} className="w-full md:w-auto">
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-3 whitespace-nowrap bg-accent px-7 py-3.5 text-sm font-semibold text-bg-primary transition-all duration-300 hover:gap-5"
            onClick={() => scrollToSection("projects", { offset: -80 })}
            data-cursor="magnetic"
          >
            Voir mes projets
            <BsArrowRight className="text-lg" />
          </button>
        </MagneticButton>

        <MagneticButton strength={0.3} className="w-full md:w-auto">
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-3 whitespace-nowrap border border-border-medium px-7 py-3.5 text-sm font-medium text-text-primary transition-all duration-300 hover:gap-5 hover:border-text-primary"
            onClick={() => scrollToSection("contact", { offset: -80 })}
            data-cursor="magnetic"
          >
            Me contacter
            <BsSend className="text-lg" />
          </button>
        </MagneticButton>
      </div>

      <div className="hero-reveal mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs uppercase tracking-widest text-text-tertiary md:mt-12">
        <span>USTHB · Promo 2027</span>
        <span className="h-[1px] w-6 bg-border-medium" />
        <span>React · NestJS · Docker</span>
        <span className="hidden h-[1px] w-6 bg-border-medium md:block" />
        <span className="hidden md:inline">Français B2 · Anglais C1</span>
      </div>
    </div>
  );
};

export default HeroText;
