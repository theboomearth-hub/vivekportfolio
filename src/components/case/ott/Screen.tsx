import Image from "next/image";
import type { Screen as ScreenData } from "@/lib/work/ott-platform";

/**
 * Grid tracks shared by every row of screens, so a phone is the same size wherever it appears: as many 168px-or-wider
 * phone columns as fit (never fewer than two), and 320px-or-wider columns for website and TV screens. Use with gap-4.
 * The tracks follow the row's own width, not the viewport's, because the menu and the agent narrow the page.
 */
export const PHONE_GRID = "grid-cols-[repeat(auto-fill,minmax(min(10.5rem,calc(50%_-_0.5rem)),1fr))]";
export const WIDE_GRID = "grid-cols-[repeat(auto-fill,minmax(min(20rem,100%),1fr))]";

/**
 * One screen from the ShemarooMe file, at a fixed shape for its platform. A screen taller than that shape (a whole
 * home page, a long form) scrolls inside its frame, so every screen in a row is the same height and the page stays short.
 * `ratio` is the frame's height ÷ width: 16/9 for a phone, 9/16 for a TV.
 */
export default function Screen({
  screen,
  ratio,
  sizes,
  rounded = "rounded-[18px]",
  tone = "light",
  caption = true,
}: {
  screen: ScreenData;
  ratio: number;
  sizes: string;
  rounded?: string;
  tone?: "light" | "dark";
  caption?: boolean;
}) {
  const { image, label } = screen;
  const tall = image.height / image.width > ratio * 1.08;
  const ring = tone === "dark" ? "ring-white/12" : "ring-border";
  const pic = <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className="block h-auto w-full" />;

  return (
    <figure className="m-0 min-w-0">
      {tall ? (
        <div
          tabIndex={0}
          role="group"
          aria-label={`${label}: the full screen scrolls inside this frame`}
          data-lenis-prevent
          style={{ aspectRatio: `1 / ${ratio}` }}
          className={`overflow-y-auto overscroll-contain bg-surface ring-1 ${ring} ${rounded} [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
        >
          {pic}
        </div>
      ) : (
        <div className={`overflow-hidden bg-surface ring-1 ${ring} ${rounded}`}>{pic}</div>
      )}
      {caption && (
        <figcaption className={`mt-2 text-caption ${tone === "dark" ? "text-white/70" : "text-muted"}`}>
          {label}
          {tall && (
            <>
              {" "}
              <span className="whitespace-nowrap font-mono text-[11px] opacity-80">· scrolls</span>
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}
