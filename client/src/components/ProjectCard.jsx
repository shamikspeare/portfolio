import { Github } from "lucide-react";
import PushpinIcon from "./PushpinIcon";

const ProjectCard = ({ project }) => {
  const {
    title, summary, featuresTitle, features, highlight, contribution, tools, href,
    image, mobileImage, mobileMedia = "(max-width: 767px)", imageAlt, featured,
  } = project;

  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      {featured && <PushpinIcon className="project-pin" />}
      <picture className="project-image">
        {mobileImage && <source media={mobileMedia} srcSet={mobileImage} />}
        <img src={image} alt={imageAlt} />
      </picture>

      <div className="project-card-body">
        <h2>{title}</h2>
        <p>{summary}</p>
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
