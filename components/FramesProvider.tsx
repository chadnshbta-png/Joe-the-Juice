"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export const TOTAL_FRAMES = 480;

/** Build the public path for a given frame number (1-indexed). */
export const framePath = (n: number) =>
  encodeURI(`/frame/frame (${n}).webp`);

type FramesState = {
  images: HTMLImageElement[];
  progress: number; // 0..1
  ready: boolean;
};

const FramesContext = createContext<FramesState>({
  images: [],
  progress: 0,
  ready: false,
});

export const useFrames = () => useContext(FramesContext);

/**
 * Preloads the ENTIRE hero image sequence (all 480 frames — none skipped) into
 * memory so the scroll-driven canvas can render any frame instantly. Exposes
 * loading progress so the preloader can show a real percentage.
 */
export default function FramesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let loaded = 0;

    const onOne = () => {
      loaded += 1;
      if (cancelled) return;
      setProgress(loaded / TOTAL_FRAMES);
      if (loaded === TOTAL_FRAMES) {
        // small beat so the 100% reads before reveal
        setReady(true);
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i += 1) {
      const img = new Image();
      img.decoding = "async";
      img.src = framePath(i);
      img.onload = onOne;
      img.onerror = onOne;
      images[i - 1] = img;
    }
    imagesRef.current = images;

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <FramesContext.Provider
      value={{ images: imagesRef.current, progress, ready }}
    >
      {children}
    </FramesContext.Provider>
  );
}
