import { useEffect, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import profilePhoto from "../assets/profile.webp";
import prudexDesktop from "../assets/prudex-desktop.jpg";
import flashProject from "../assets/flashproject.webp";
import flashProjectMobile from "../assets/flashproject-mobile.webp";
import FlashMemory from "../components/FlashMemory";
import ProjectCard from "../components/ProjectCard";
import SiteNav from "../components/SiteNav";
import SkillExplorer from "../components/SkillExplorer";

const EMAIL = "gshamik14@gmail.com";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const resumes = [
  { label: "Software engineering", file: "Shamik-Goswami-SDE-Resume.pdf" },
  { label: "Systems engineering", file: "Shamik-Goswami-Systems-Resume.pdf" },
];

const skillFields = [
  { id: "all", label: "All" },
  { id: "embedded", label: "Embedded" },
  { id: "software", label: "Software" },
  { id: "ml", label: "AI and ML" },
];

const skills = [
  { name: "C", fields: ["embedded"] },
  { name: "C++", fields: ["embedded", "software"] },
  { name: "Verilog", fields: ["embedded"] },
  { name: "STM32", fields: ["embedded"] },
  { name: "ARM Cortex-M", fields: ["embedded"] },
  { name: "FreeRTOS", fields: ["embedded"] },
  { name: "ESP32", fields: ["embedded"] },
  { name: "Arduino", fields: ["embedded"] },
  { name: "SPI", fields: ["embedded"] },
  { name: "I2C", fields: ["embedded"] },
  { name: "UART", fields: ["embedded"] },
  { name: "STM32CubeIDE", fields: ["embedded"] },
  { name: "KiCad", fields: ["embedded"] },
  { name: "ROS 2", fields: ["embedded"] },
  { name: "MATLAB", fields: ["embedded"] },
  { name: "Linux", fields: ["embedded", "software"] },
  { name: "Git", fields: ["embedded", "software"] },
  { name: "Python", fields: ["software", "ml"] },
  { name: "JavaScript", fields: ["software"] },
  { name: "TypeScript", fields: ["software"] },
  { name: "Java", fields: ["software"] },
  { name: "SQL", fields: ["software"] },
  { name: "React", fields: ["software"] },
  { name: "Next.js", fields: ["software"] },
  { name: "Node.js", fields: ["software"] },
  { name: "FastAPI", fields: ["software"] },
  { name: "Docker", fields: ["software"] },
  { name: "AWS", fields: ["software"] },
  { name: "PyTorch", fields: ["ml"] },
  { name: "TensorFlow", fields: ["ml"] },
  { name: "Keras", fields: ["ml"] },
  { name: "OpenCV", fields: ["ml"] },
  { name: "NumPy", fields: ["ml"] },
  { name: "Pandas", fields: ["ml"] },
  { name: "Matplotlib", fields: ["ml"] },
  { name: "RAG", fields: ["ml"] },
];

const projects = [
  {
    title: "Prudex",
    summary:
      "Prudex lets founders in India stress-test a business idea before spending time and money on it. You describe the product, buyer, problem, price and sales channel, and it builds an interactive board showing what must be true, what helps you and what could go wrong.",
    featuresTitle: "Core features",
    features: [
      "50 simulated buyers with distinct segments and personalities, a sentiment breakdown and one-to-one chat to question their objections.",
      "Competitor analysis covering the alternatives buyers use today, how crowded the market is and whether the business can last.",
      "Founder playbook with the risks to fix first, numbers to track and step-by-step actions.",
      "Market Oracle for questions across the whole board, plus slide export.",
    ],
    highlight: {
      label: "Why it's powerful:",
      text: "it goes beyond a chatbot's opinion. Market scores are calculated by fixed rules and checked against a corpus of real companies from Y Combinator and Wikidata, and vague ideas are turned back for more detail.",
    },
    tools: ["Next.js", "FastAPI"],
    href: "https://github.com/Namaha-51/pulsegraph-web",
    image: prudexDesktop,
    imageAlt:
      "Prudex: market and competitor analysis for your idea, shown with a crowd of buyers judging a cup of tea priced at 20 rupees",
    featured: true,
  },
  {
    title: "RTOS-based flash storage controller",
    summary:
      "STM32-based SPI NOR flash controller with read, page-program and sector-erase operations, and a foundation for RTOS scheduling and DMA.",
    contribution: "bare-metal firmware, SPI driver and flash memory interface.",
    tools: ["STM32", "Embedded C", "SPI NOR", "FreeRTOS"],
    href: "https://github.com/shamikspeare/rtos-based-flash-storage-controller",
    image: flashProject,
    mobileImage: flashProjectMobile,
    imageAlt: "STM32 SPI NOR flash storage controller architecture",
  },
];

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <button type="button" className="pill" onClick={copy}>
      <Icon size={18} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
};

const Home = () => (
  <>
    <SiteNav sections={sections} />

    <main className="frame" id="top">
      <section className="hero">
        <img src={profilePhoto} alt="Shamik Goswami" width="96" height="96" />
        <h1>Shamik Goswami builds firmware and the software around it.</h1>
        <p>
          I write STM32 drivers in C and full-stack products in Next.js and FastAPI. I&apos;m
          studying Electrical and Electronics Engineering at IEM Kolkata, class of 2028.
        </p>
        <div className="actions">
          <a className="pill" href="#resume">Get my resume</a>
          <a className="pill pill-light" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </section>

      <FlashMemory initialText="Hi, I'm Shamik. I'd love to work on your firmware." />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
        </div>
        <div className="project-list">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="section" id="skills" aria-labelledby="skills-title">
        <SkillExplorer fields={skillFields} skills={skills} />
      </section>

      <section className="section" id="resume" aria-labelledby="resume-title">
        <div className="section-head">
          <h2 id="resume-title">Resume</h2>
        </div>
        <div className="resume-list">
          {resumes.map(({ label, file }) => (
            <a
              key={file}
              className="resume-download"
              href={`/resumes/${file}`}
              aria-label={`Download ${label.toLowerCase()} resume`}
              download
            >
              {label}
              <Download size={28} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Hiring for firmware or software? Let&apos;s talk.</h2>
        <address>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/shamikspeare
          </a>
          <a href="https://github.com/shamikspeare" target="_blank" rel="noopener noreferrer">
            github.com/shamikspeare
          </a>
        </address>
        <CopyEmailButton />
      </section>
    </main>
  </>
);

export default Home;
