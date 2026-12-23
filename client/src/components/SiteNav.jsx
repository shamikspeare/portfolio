import { useEffect, useState } from "react";
import { useIndicator } from "../hooks/use-indicator";

/* A section becomes current once its top passes this distance from the viewport top. */
const ACTIVE_LINE = 180;

const SiteNav = ({ sections }) => {
  const [current, setCurrent] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [linksRef, indicatorStyle] = useIndicator(hovered ?? current);

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(
        ({ id }) => document.getElementById(id).getBoundingClientRect().top <= ACTIVE_LINE,
      );
      setCurrent((atEnd ? sections : passed).at(-1)?.id ?? null);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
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
