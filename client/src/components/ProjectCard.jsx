import { Github } from "lucide-react";
import PushpinIcon from "./PushpinIcon";

const ProjectCard = ({ project }) => {
  const {
    title, summary, sections = [], featuresTitle, features, highlight, contribution, tools, href,
    image, mobileImage, imageAlt, wide, featured, theme,
  } = project;

  const className = [
    "project-card",
    wide && "project-card-wide",
    featured && "project-card-featured",
    theme && `project-card-${theme}`,
  ].filter(Boolean).join(" ");

  return (
    <article className={className}>
      {featured && <PushpinIcon className="project-pin" />}
      <picture className="project-image">
        {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
        <img src={image} alt={imageAlt} />
      </picture>

      <div className="project-card-body">
        <h2>{title}</h2>
        <p>{summary}</p>
        {sections.map((section) => (
          <div key={section.title}>
            <h3>{section.title}</h3>
            <p>{section.text}</p>
          </div>
        ))}
        {features && (
          <>
            <h3>{featuresTitle}</h3>
            <ul className="project-features">
              {features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </>
        )}
        {highlight && (
          <p>
            <strong>{highlight.label}</strong> {highlight.text}
          </p>
        )}
        {contribution && (
          <p className="project-contribution">
            <strong>My part:</strong> {contribution}
          </p>
        )}
        <ul className="project-tools" aria-label={`Tools used in ${title}`}>
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <a
          className="button project-github-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={20} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          View on GitHub
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;
