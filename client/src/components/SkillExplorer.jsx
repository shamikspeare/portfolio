import { useState } from "react";
import { useIndicator } from "../hooks/use-indicator";

const SkillExplorer = ({ fields, skills }) => {
  const [field, setField] = useState("all");
  const [filterRef, indicatorStyle] = useIndicator(field);

  return (
    <>
      <div className="section-head">
        <h2 id="skills-title">Skills</h2>
        <div className="skill-filter" role="group" aria-label="Filter skills" ref={filterRef}>
          <span className="indicator" style={indicatorStyle} aria-hidden="true" />
          {fields.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              data-indicator={id}
              aria-pressed={field === id}
              onClick={() => setField(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul className="skill-grid">
        {skills.map(({ name, fields: skillFields }) => {
          const matches = field === "all" || skillFields.includes(field);
          return (
            <li key={name} className={matches ? undefined : "skill-dimmed"} aria-hidden={!matches}>
              {name}
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default SkillExplorer;
