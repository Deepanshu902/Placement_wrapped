import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Share2, Link as LinkIcon } from "lucide-react";
import type { Answers } from "../lib/questions";
import Poster, { type Visibility } from "./Poster";
import { cardStats, statLabels } from "../lib/personality";
export default function CardStudio({
  answers,
  restart,
  preview,
}: {
  answers: Answers;
  restart: () => void;
  preview: boolean;
}) {
  const [format, formatTo] = useState<"portrait" | "square">("portrait"),
    [show, setShow] = useState<Visibility>({}),
    [notice, msg] = useState(""),
    [file, setFile] = useState<File | null>(null),
    [attempt, retry] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    async function prepare() {
      await document.fonts.ready;
      if (!ref.current || !active) return;
      const { toBlob } = await import("html-to-image");
      const blob = await toBlob(ref.current, {
        pixelRatio: 1,
        canvasWidth: 1080,
        canvasHeight: format === "portrait" ? 1920 : 1080,
        preferredFontFormat: "woff2",
      });
      if (!blob) throw Error();
      if (active)
        setFile(
          new File([blob], `placement-wrapped-2026-${format}.png`, {
            type: "image/png",
          }),
        );
    }
    prepare().catch(() => {
      if (active) msg("Couldn’t render this card. Try again.");
    });
    return () => {
      active = false;
    };
  }, [answers, format, show, attempt]);
  function download() {
    if (!file) return;
    const url = URL.createObjectURL(file),
      a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    msg("PNG ready in your downloads.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.origin);
      msg("Website link copied.");
    } catch {
      msg(`Copy this link: ${location.origin}`);
    }
  }
  async function share() {
    if (!file) return;
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Placement Wrapped 2026",
        });
        msg("Card shared.");
      } else {
        download();
        msg("Card downloaded. Attach the PNG to your post.");
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError"))
        msg("Sharing unavailable. Use Download PNG instead.");
    }
  }
  return (
    <main className="studio">
      <div className="exportwrap">
        <div ref={ref}>
          <Poster answers={answers} format={format} show={show} />
        </div>
      </div>
      <div className="studioControls">
        <div className="sectiontag">
          {preview ? "SAMPLE CARD" : "THE FINAL CHAPTER"}
        </div>
        <h1>
          Your Wrapped,
          <br />
          <em>ready to share.</em>
        </h1>
        <p className="muted">Choose your format and what makes the cut.</p>
        <fieldset>
          <legend>Card format</legend>
          <div className="choices">
            {(["portrait", "square"] as const).map((f) => (
              <button
                key={f}
                aria-pressed={format === f}
                onClick={() => {
                  if (f !== format) {
                    setFile(null);
                    msg("");
                    formatTo(f);
                  }
                }}
              >
                {f === "portrait" ? "Story · 9:16" : "Post · 1:1"}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Show on card</legend>
          <div className="checks">
            {[
              ...(answers.name ? [["name", "Name"]] : []),
              ...cardStats(answers).map((key) => [key, statLabels[key]]),
              ["line", "One-liner"],
            ].map(([k, label]) => (
              <label key={k}>
                <input
                  type="checkbox"
                  checked={show[k as keyof Visibility] !== false}
                  onChange={() => {
                    setFile(null);
                    msg("");
                    setShow({ ...show, [k]: show[k as keyof Visibility] === false });
                  }}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="actions">
          <button disabled={!file} className="primary" onClick={download}>
            <Download size={17} />
            Download PNG
          </button>
          <button disabled={!file} className="secondary" onClick={share}>
            <Share2 size={17} />
            Share
          </button>
        </div>
        <p role="status" className="muted">
          {notice ||
            (!file ? "Preparing your PNG…" : "Based on self-reported answers.")}
        </p>
        {notice.startsWith("Couldn’t") && (
          <button
            className="link"
            onClick={() => {
              msg("");
              retry(attempt + 1);
            }}
          >
            Retry export
          </button>
        )}
        <div className="studioLinks">
          <button className="link" onClick={copy}>
            <LinkIcon size={15} />
            Copy website link
          </button>
          <button className="link" onClick={restart}>
            {preview ? "Create your own Wrapped" : "Edit & regenerate"}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </main>
  );
}
