import { useEffect, useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import githubLogo from "../assets/github.svg";
import linkedinLogo from "../assets/linkedin.svg";
import profilePhoto from "../assets/profile.webp";
import prudexDesktop from "../assets/prudex-desktop.jpg";
import checkItBanner from "../assets/checkit.webp";
import flashProject from "../assets/flashproject.webp";
import flashProjectMobile from "../assets/flashproject-mobile.webp";
import ProjectCard from "../components/ProjectCard";
import SiteNav from "../components/SiteNav";
import SkillExplorer from "../components/SkillExplorer";

const EMAIL = "gshamik14@gmail.com";

const sections = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const RESUME = "/resumes/Shamik-Goswami-Resume.pdf";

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
    wide: true,
    featured: true,
  },
  {
    title: "Check it",
    summary:
      "Check it is a Chrome extension that fact-checks what you're watching or reading. Play a video, snip part of the screen, paste a link or type a claim, and it shows how true it is, how confident it is and which sources back or dispute it. For political content, it also shows the left-right leaning.",
    sections: [
      {
        title: "The problem it solves",
        text: "False and slanted claims spread through reels, screenshots and headlines faster than anyone can verify them. Checking one by hand means leaving the page, searching several outlets and guessing which to trust.",
      },
      {
        title: "Why it's unique",
        text: "It goes beyond a chatbot's opinion. It compares each claim with published news, a dedicated model judges whether each source supports or disputes it, and the truth score is calculated by fixed rules in code. When there isn't enough evidence, it says so.",
      },
    ],
    featuresTitle: "Core features",
    features: [
      "Four ways to check: tab audio, screen snip, article link and typed text.",
      "Video checks that turn speech into a transcript and reject songs and memes without a real claim.",
      "Screenshot reading with OCR.",
      "Truth score, confidence score and source list for every check.",
      "Separates facts from opinions and checks up to three facts.",
      "Left-right political meter, shown only for political content.",
      "Same-story filtering, so unrelated articles aren't counted.",
      "Professional fact-check verdicts, when available.",
      "Source summaries, with each fact verified against a quote.",
      "For article links, a framing check for misleading wording or missing details.",
      "Dashboard with history and overview, plus Recheck for new coverage.",
      "Incognito mode, and no sign-up needed.",
      "A custom web scraper for fetching articles from chosen publishers in India, the US, the UK and Australia (in progress).",
    ],
    tools: [
      "React",
      "Chrome Extension (Manifest V3)",
      "FastAPI",
      "PyTorch and Hugging Face (DeBERTa, MiniLM, Longformer)",
      "Groq (LLM and Whisper)",
      "Neon Postgres",
    ],
    href: "https://github.com/shamikspeare/Check-it",
    image: checkItBanner,
    imageAlt:
      "Check it before you believe it: a scale weighing an article against what sources say, with the claim rated 12% true",
    wide: true,
    theme: "pink",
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

      <section className="section" id="skills" aria-labelledby="skills-title">
        <SkillExplorer fields={skillFields} skills={skills} />
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
        </div>
        <div className="project-list">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="section" id="resume" aria-label="Resume">
        <a className="resume-download" href={RESUME} aria-label="Download resume" download>
          Resume
          <Download size={28} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </section>

      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Want to connect?</h2>
        <address>
          <a href={`mailto:${EMAIL}`}>
            <Mail size={20} aria-hidden="true" />
            {EMAIL}
          </a>
          <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
            <img src={linkedinLogo} alt="" width="20" height="20" />
            linkedin.com/in/shamikspeare
          </a>
          <a href="https://github.com/shamikspeare" target="_blank" rel="noopener noreferrer">
            <img src={githubLogo} alt="" width="20" height="20" />
            github.com/shamikspeare
          </a>
        </address>
        <CopyEmailButton />
      </section>
    </main>
  </>
);

export default Home;
