import {
  useEffect,
  useRef,
  useState,
  useCallback,
} from "react";
import { Analytics } from "@vercel/analytics/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { resumeData } from "./data/resumeData";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════  CURSOR  ═══════════════════════════════════ */
function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth <= 768) return;
    const el = ref.current;
    if (!el) return;

    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    document.addEventListener("mousemove", onMove);

    const tick = () => {
      pos.x += (mouse.x - pos.x) / 6;
      pos.y += (mouse.y - pos.y) / 6;
      gsap.set(el, { x: pos.x, y: pos.y });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    const over = (e: Event) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        gsap.to(el, { scale: 0, duration: 0.2 });
      }
    };
    const out = (e: Event) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        gsap.to(el, { scale: 1, duration: 0.2 });
      }
    };
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, []);

  return <div className="cursor-dot" ref={ref} />;
}

/* ═══════════════════════════════  PARTICLE CANVAS  ══════════════════════════════ */
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let id = 0;

    const particles: { x: number; y: number; r: number; dx: number; dy: number; o: number }[] = [];
    const COUNT = Math.min(80, Math.floor((w * h) / 18000));
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        o: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,245,${p.o})`;
        ctx.fill();
      }
      // draw faint lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,245,${0.06 * (1 - dist / 120)})`;
            ctx.stroke();
          }
        }
      }
      id = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="particle-canvas" />;
}

/* ═══════════════════════════════════  NAVBAR  ════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <span className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        AN
      </span>
      <ul className={`navbar-links${open ? " navbar-links--open" : ""}`}>
        {links.map((l) => (
          <li key={l}>
            <button className="nav-link-btn" onClick={() => scrollTo(l)}>
              {l}
            </button>
          </li>
        ))}
      </ul>
      <button className="nav-hamburger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

/* ═══════════════════════════════════  HERO  ══════════════════════════════════════ */
function Hero() {
  const { profile } = resumeData;
  const [roleIdx, setRoleIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(".hero-eyebrow", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
      .fromTo(
        ".hero-name .char",
        { opacity: 0, y: 80, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out", stagger: 0.035 },
        "-=0.3"
      )
      .fromTo(".hero-role-wrap", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.3")
      .fromTo(".hero-summary", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2")
      .fromTo(".hero-tags", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2")
      .fromTo(".hero-ctas", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2")
      .fromTo(".hero-scroll-hint", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.2");
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIdx((i) => (i + 1) % profile.roles.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(iv);
  }, [profile.roles.length]);

  const nameChars = profile.name.split("").map((c, i) => (
    <span key={i} className={`char${c === " " ? " char-space" : ""}`}>
      {c === " " ? "\u00A0" : c}
    </span>
  ));

  return (
    <section className="hero">
      <ParticleCanvas />
      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span className="eyebrow-dot" />
          Open to New Roles
        </p>
        <h1 className="hero-name">{nameChars}</h1>
        <div className="hero-role-wrap">
          <span className={`hero-role${visible ? " hero-role--in" : " hero-role--out"}`}>
            {profile.roles[roleIdx]}
          </span>
        </div>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-tags">
          {profile.roles.map((r) => (
            <span key={r} className="hero-tag">
              {r}
            </span>
          ))}
        </div>
        <div className="hero-ctas">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Get in Touch
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════  ABOUT  ═════════════════════════════════════ */
function About() {
  const { profile, highlights } = resumeData;

  return (
    <section className="section about" id="about">
      <div className="about-grid">
        <div className="about-photo-wrap" data-reveal>
          <img src={profile.photo} alt={profile.name} className="about-photo" />
          <div className="about-photo-glow" />
        </div>
        <div className="about-text">
          <p className="section-label" data-reveal>
            About Me
          </p>
          <h2 className="section-title" data-reveal data-delay="0.1">
            Turning <span className="gradient-text">complex data</span> into
            <br /> real-world impact.
          </h2>
          {/* <p className="about-bio" data-reveal data-delay="0.2">
            {profile.summary}
          </p> */}
          <div className="about-stats">
            {highlights.map((h, i) => (
              <div key={i} className="stat-card" data-reveal data-delay={0.25 + i * 0.08}>
                <span className="stat-value">{h.value}</span>
                <span className="stat-label">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════  TECH STACK (MARQUEE)  ══════════════════════════ */
function TechStack() {
  const { techRows } = resumeData;
  const rowLabels = [
    "AI & Deep Learning",
    "Computer Vision & Research",
    "Data & Infrastructure",
    "Languages & Frameworks",
  ];

  return (
    <section className="section tech" id="skills">
      <p className="section-label" data-reveal>
        Tech Stack
      </p>
      <h2 className="section-title" data-reveal data-delay="0.1">
        Tools I build with <span className="gradient-text">every single day.</span>
      </h2>
      <div className="tech-marquees">
        {techRows.map((row, i) => (
          <div key={i} className="tech-row">
            <span className="tech-row-label" data-reveal data-delay={0.15 + i * 0.05}>
              {rowLabels[i]}
            </span>
            <div className={`tech-marquee tech-marquee--${i % 2 === 0 ? "left" : "right"}`}>
              <div className="tech-marquee-track">
                {[...row, ...row].map((item, j) => (
                  <span key={j} className="tech-pill">
                    <span className={`tech-pill-dot tech-pill-dot--${i % 4}`} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════  EXPERIENCE  ════════════════════════════════════ */
function Experience() {
  const { experiences } = resumeData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-timeline",
            start: "top 60%",
            end: "bottom 30%",
            scrub: 1.5,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section experience" id="experience">
      <p className="section-label" data-reveal>
        Experience
      </p>
      <h2 className="section-title" data-reveal data-delay="0.1">
        Where I&rsquo;ve <span className="gradient-text">made my mark.</span>
      </h2>
      <div className="exp-timeline">
        <div className="exp-line">
          <div className="exp-line-fill" />
        </div>
        {experiences.map((exp, i) => (
          <div key={i} className="exp-card">
            <div className="exp-dot" />
            <div className="exp-card-inner">
              <span className="exp-period">{exp.period}</span>
              <h3 className="exp-company">{exp.company}</h3>
              <p className="exp-role">{exp.role}</p>
              <p className="exp-location">{exp.location}</p>
              <p className="exp-summary">{exp.summary}</p>
              <div className="exp-tech">
                {exp.techStack.map((t) => (
                  <span key={t} className="exp-tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════  PROJECTS  ══════════════════════════════════════ */
function Projects() {
  const { projects } = resumeData;

  return (
    <section className="section projects" id="projects">
      <p className="section-label" data-reveal>
        Projects
      </p>
      <h2 className="section-title" data-reveal data-delay="0.1">
        Things I&rsquo;ve <span className="gradient-text">built for Learning.</span>
      </h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card" data-reveal data-delay={0.1 + i * 0.06}>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-summary">{p.summary}</p>
            <div className="project-stack">
              {p.stack.map((s) => (
                <span key={s} className="stack-pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════  EDUCATION  ═════════════════════════════════════ */
function Education() {
  const { education } = resumeData;

  return (
    <section className="section education" id="education">
      <p className="section-label" data-reveal>
        Education
      </p>
      <h2 className="section-title" data-reveal data-delay="0.1">
        Academic <span className="gradient-text">foundation.</span>
      </h2>
      <div className="edu-cards">
        {education.map((edu, i) => (
          <div key={i} className="edu-card" data-reveal data-delay={0.15 + i * 0.1}>
            <div className="edu-top">
              <h3 className="edu-school">{edu.school}</h3>
              <span className="edu-period">{edu.period}</span>
            </div>
            <p className="edu-degree">{edu.degree}</p>
            <div className="edu-meta">
              <span className="edu-gpa">GPA: {edu.gpa}</span>
              <span className="edu-loc">{edu.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════  CONTACT  ═══════════════════════════════════════ */
function Contact() {
  const { profile } = resumeData;

  return (
    <section className="section contact" id="contact">
      <p className="section-label" data-reveal>
        Contact
      </p>
      <h2 className="section-title" data-reveal data-delay="0.1">
        Let&rsquo;s <span className="gradient-text">connect.</span>
      </h2>
      <p className="contact-sub" data-reveal data-delay="0.15">
        I&rsquo;m always open to discussing new opportunities, collaborations, or interesting ideas.
      </p>
      <div className="contact-btns" data-reveal data-delay="0.2">
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          {profile.email}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
          GitHub
        </a>
      </div>
    </section>
  );
}

/* ═══════════════════════════════  FOOTER  ════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <span>&copy; {new Date().getFullYear()} Awaiz Noor. All rights reserved.</span>
    </footer>
  );
}

/* ═══════════════════════════════  APP ROOT  ══════════════════════════════════════ */
export default function App() {
  useEffect(() => {
    /* ── Lenis smooth scroll ── */
    const lenis = new Lenis({
      duration: 1.5,
      smoothWheel: true,
      wheelMultiplier: 1.4,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    /* ── GSAP scroll-triggered reveals ── */
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Cursor />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
      <Analytics />
    </>
  );
}
