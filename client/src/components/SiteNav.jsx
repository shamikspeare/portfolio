import { useEffect, useState } from "react";
import { useIndicator } from "../hooks/use-indicator";

/* A section becomes current once its top passes this distance from the viewport top. */
const ACTIVE_LINE = 120;

const SiteNav = ({ sections }) => {
  const [current, setCurrent] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [linksRef, indicatorStyle] = useIndicator(hovered ?? current);

  useEffect(() => {
    const topOf = (id) => document.getElementById(id).getBoundingClientRect().top;
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let active = sections.filter(({ id }) => topOf(id) <= ACTIVE_LINE).at(-1)?.id ?? null;
      if (atEnd) {
        // The page can run out before a clicked section reaches the line.
        const clicked = window.location.hash.slice(1);
        const stillInView = sections.some(({ id }) => id === clicked) && topOf(clicked) >= 0;
        active = stillInView ? clicked : sections.at(-1).id;
      }
      setCurrent(active);
    };
    const events = ["scroll", "resize", "hashchange"];
    update();
    events.forEach((event) => window.addEventListener(event, update, { passive: true }));
    return () => events.forEach((event) => window.removeEventListener(event, update));
  }, [sections]);

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <a className="site-name" href="#top">Shamik Goswami</a>
        <nav aria-label="Sections" ref={linksRef} onPointerLeave={() => setHovered(null)}>
          <span className="indicator" style={indicatorStyle} aria-hidden="true" />
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              data-indicator={id}
              aria-current={current === id ? "true" : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(id)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default SiteNav;
