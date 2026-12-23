import { useState } from "react";
import { Download } from "lucide-react";
import profilePhoto from "../assets/LINKEDIN PP 2.jpg";
import prudexDesktop from "../assets/prudex-desktop.jpg";
import prudexMobile from "../assets/prudex-mobile.jpg";
import flashProject from "../assets/flashproject.webp";
import flashProjectMobile from "../assets/flashproject-mobile.webp";
import ProjectCard from "../components/ProjectCard";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const resumes = [
  { label: "SDE resume", file: "Shamik-Goswami-SDE-Resume.pdf" },
  { label: "systems engineering resume", file: "Shamik-Goswami-Systems-Resume.pdf" },
];

const skillGroups = [
  {
    title: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript", "Java"],
  },
  {
    title: "Tools",
    skills: ["KiCad", "STM32", "STM32CubeIDE", "Git", "Linux", "ROS 2", "Arduino", "ESP32", "React", "Node.js"],
  },
  {
    title: "Machine learning",
    skills: ["TensorFlow", "PyTorch", "Keras", "OpenCV", "NumPy", "Pandas", "Matplotlib"],
  },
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
    mobileImage: prudexMobile,
    mobileMedia: "(max-width: 599px)",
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

const Home = () => {
  const [activeSection, setActiveSection] = useState("projects");

  return (
    <div className="site-shell">
      <aside className="profile" aria-label="About Shamik">
        <img
          className="profile-photo"
          src={profilePhoto}
          alt="Shamik Goswami"
          draggable="false"
        />

        <div className="profile-copy">
          <h1>Shamik Goswami</h1>
          <p className="profile-role">
            Aspiring embedded / firmware developer <span className="pronouns">(he/him)</span>
          </p>
          <p className="profile-about">
            B.Tech in Electrical &amp; Electronics Engineering at IEM Kolkata. Born 14 July 2004,
            based in Kolkata, India.
          </p>
        </div>

        <section className="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.skills.join(", ")}</p>
            </div>
          ))}
        </section>

        <address className="profile-links">
          <a href="mailto:gshamik14@gmail.com">gshamik14@gmail.com</a>
          <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/shamikspeare
          </a>
          <a href="https://github.com/shamikspeare" target="_blank" rel="noopener noreferrer">
            github.com/shamikspeare
          </a>
        </address>
      </aside>

      <main className="content">
        <nav className="section-nav" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeSection === id}
              aria-controls={`${id}-panel`}
              onClick={() => setActiveSection(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <section
          className="project-list"
          id="projects-panel"
          aria-label="Projects"
          hidden={activeSection !== "projects"}
        >
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </section>

        <section
          className="panel"
          id="resume-panel"
          aria-labelledby="resume-title"
          hidden={activeSection !== "resume"}
        >
          <h2 id="resume-title">Resume</h2>
          <div className="resume-list">
            {resumes.map(({ label, file }) => (
              <a key={file} className="button resume-download" href={`/resumes/${file}`} download>
                <Download size={20} aria-hidden="true" />
                Download {label}
              </a>
            ))}
          </div>
        </section>

        <section
          className="panel"
          id="contact-panel"
          aria-labelledby="contact-title"
          hidden={activeSection !== "contact"}
        >
          <h2 id="contact-title">Contact</h2>
          <address className="contact-links">
            <p>
              Email: <a href="mailto:gshamik14@gmail.com">gshamik14@gmail.com</a>
            </p>
            <p>
              LinkedIn:{" "}
              <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/shamikspeare
              </a>
            </p>
          </address>
        </section>
      </main>
    </div>
  );
};

export default Home;
