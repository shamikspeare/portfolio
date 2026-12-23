import { useState } from "react";
import { Download } from "lucide-react";
import profilePhoto from "../assets/LINKEDIN PP 2.jpg";
import bmsThumbnail from "../assets/bms_thumbnail.webp";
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
    title: "RTOS-based flash storage controller",
    summary:
      "STM32-based SPI NOR flash controller with read, page-program and sector-erase operations, and a foundation for RTOS scheduling and DMA.",
    contribution: "bare-metal firmware, SPI driver and flash memory interface.",
    tools: ["STM32", "Embedded C", "SPI NOR", "FreeRTOS"],
    href: "https://github.com/shamikspeare/rtos-based-flash-storage-controller",
    image: flashProject,
    mobileImage: flashProjectMobile,
    imageAlt: "STM32 SPI NOR flash storage controller architecture",
    imageFit: "cover",
  },
  {
    title: "4S Li-ion BMS",
    summary: "Compact protection and cell-balancing board for a four-cell lithium-ion pack.",
    contribution: "PCB design, circuit validation and embedded firmware.",
    tools: ["KiCad", "Embedded C", "LTspice"],
    href: "https://github.com/shamikspeare?tab=repositories&q=BMS",
    image: bmsThumbnail,
    imageAlt: "Lithium-ion battery management system board",
    imageFit: "contain",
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
          <address className="profile-links">
            <a href="mailto:gshamik14@gmail.com">gshamik14@gmail.com</a>
            <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/shamikspeare
            </a>
            <a href="https://github.com/shamikspeare" target="_blank" rel="noopener noreferrer">
              github.com/shamikspeare
            </a>
          </address>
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
