import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

/** Types and erases each phrase in turn. Stays on the first phrase for reduced motion. */
export function TypingText({
  phrases,
  pauseLabel,
  playLabel,
}: {
  phrases: string[];
  pauseLabel: string;
  playLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(phrases[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  const phrase = phrases[index] ?? "";

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let delay = deleting ? 45 : 95;
    if (!deleting && count === phrase.length) delay = 1800;
    const id = setTimeout(() => {
      if (!deleting && count === phrase.length) {
        setDeleting(true);
      } else if (deleting && count === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setCount((c) => c + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [playing, deleting, count, phrase.length, phrases.length]);

  return (
    <div className="flex items-center justify-center gap-3">
      <p
        className="flex min-h-[2.25rem] items-center text-xl font-medium text-rose-mauve sm:text-2xl"
        data-testid="typing-text"
      >
        <span dir="auto">{phrase.slice(0, count)}</span>
        <span
          aria-hidden
          className={`ms-1 inline-block h-6 w-0.5 rounded-full bg-rose-mauve ${playing ? "animate-pulse" : ""}`}
        />
      </p>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? pauseLabel : playLabel}
        className="glass grid size-8 shrink-0 place-items-center rounded-full text-rose-mauve transition-colors hover:text-rose-deep"
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </div>
  );
}
