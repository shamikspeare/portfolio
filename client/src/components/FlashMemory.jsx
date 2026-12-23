import { useEffect, useState } from "react";

const CAPACITY = 128;
const ERASED = 0xff;
const WRITE_INTERVAL_MS = 28;

const encode = (text) => [...new TextEncoder().encode(text)];
const toHex = (byte) => byte.toString(16).toUpperCase().padStart(2, "0");
const toCharacter = (byte) => (byte > 32 && byte < 127 ? String.fromCharCode(byte) : "·");
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* A small model of NOR flash: writes append, and only an erase frees space. */
const FlashMemory = ({ initialText }) => {
  const [stored, setStored] = useState(() => encode(initialText));
  const [written, setWritten] = useState(0);
  const [draft, setDraft] = useState("");
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (written >= stored.length) return undefined;
    if (prefersReducedMotion()) {
      setWritten(stored.length);
      return undefined;
    }
    const timer = setTimeout(() => setWritten((count) => count + 1), WRITE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [written, stored]);

  const write = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    const next = [...stored, ...encode(stored.length ? ` ${draft.trim()}` : draft.trim())];
    if (next.length > CAPACITY) {
      setFull(true);
      return;
    }
    setStored(next);
    setDraft("");
  };

  const erase = () => {
    setStored([]);
    setWritten(0);
    setFull(false);
  };

  return (
    <div className="flash">
      <div className="flash-grid" aria-hidden="true">
        {Array.from({ length: CAPACITY }, (_, address) => {
          const programmed = address < written;
          const byte = programmed ? stored[address] : ERASED;
          return (
            <span
              key={address}
              className={programmed ? "byte byte-written" : "byte"}
              style={{ "--address": address }}
              data-hex={toHex(byte)}
              data-character={programmed ? toCharacter(byte) : toHex(byte)}
            />
          );
        })}
      </div>

      <form className="flash-controls" onSubmit={write}>
        <p role="status">
          {full
            ? "Not enough space left. Erase the memory, then write again."
            : "This is flash memory. Write to it, then hover or tap a byte to read it."}
        </p>
        <input
          type="text"
          aria-label="Message to write"
          placeholder="Type a message"
          maxLength={64}
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="pill">Write</button>
        <button type="button" className="pill pill-light" onClick={erase}>Erase</button>
      </form>
    </div>
  );
};

export default FlashMemory;
