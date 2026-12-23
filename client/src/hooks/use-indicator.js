import { useCallback, useLayoutEffect, useRef, useState } from "react";

/* Measures the item marked data-indicator="<id>" so a highlight can slide to it. */
export const useIndicator = (activeId) => {
  const ref = useRef(null);
  const [style, setStyle] = useState({ opacity: 0 });

  const measure = useCallback(() => {
    const item = ref.current?.querySelector(`[data-indicator="${activeId}"]`);
    if (!item) {
      setStyle((current) => ({ ...current, opacity: 0 }));
      return;
    }
    setStyle({
      opacity: 1,
      width: item.offsetWidth,
      transform: `translateX(${item.offsetLeft}px)`,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    [...ref.current.children].forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [measure]);

  return [ref, style];
};
