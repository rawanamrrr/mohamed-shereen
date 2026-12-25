import { useEffect, useRef, useState } from "react";
import openingPoster from "@/assets/opening-poster.webp";
import heroStill from "@/assets/hero-still.webp";
import openingHero from "@/assets/opening-hero.mp4";

export const INTRO_OPENED_EVENT = "intro:opened"; // envelope tapped
export const INTRO_FINISHED_EVENT = "intro:finished"; // flaps clear: show the hero text

// The envelope opening and the looping hero are ONE video in ONE player, so there is
// no swap (and no possible jump or zoom) between them on any phone.
//   0s -> LOOP_START   the envelope opens onto the first hero frame
//   LOOP_START -> end  the hero scene; its end dissolves back to that same first frame
const REVEAL_AT = 1;
const LOOP_START = 1.456;

// iPhones don't download a video until it is played, so the first tap would have to wait.
const isIOS = () =>
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const layer = "absolute inset-0 h-full w-full max-w-none object-cover pointer-events-none";

export const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [painted, setPainted] = useState(false); // the video is showing real frames
  const [still, setStill] = useState(false); // video unavailable: show a photo instead

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let opened = false;
    let revealed = false;
    let watch = 0;
    let safety = 0;

    // iPhone: download the whole video now, while the guest looks at the closed envelope.
    // If they tap before it is ready, the normal streaming source is used as before.
    const download = new AbortController();
    let blobUrl = "";
    if (isIOS()) {
      fetch(openingHero, { signal: download.signal })
        .then((res) => (res.ok ? res.blob() : Promise.reject(new Error("video"))))
        .then((blob) => {
          if (opened || download.signal.aborted) return;
          blobUrl = URL.createObjectURL(new Blob([blob], { type: "video/mp4" }));
          video.src = blobUrl;
          video.load();
        })
        .catch(() => undefined);
    }

    video.muted = true; // the video has no sound; phones also require this to play inline

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      window.clearInterval(watch);
      window.clearTimeout(safety);
      window.dispatchEvent(new Event(INTRO_FINISHED_EVENT));
    };
    const useStill = () => {
      setStill(true);
      reveal();
    };

    const open = () => {
      if (opened) return;
      opened = true;
      if (!blobUrl) download.abort();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        useStill();
        return;
      }
      // Uncover the video on its very first frame, so no movement is skipped.
      if ("requestVideoFrameCallback" in video) {
        video.requestVideoFrameCallback(() => setPainted(true));
      }
      video.play().catch(useStill);
      watch = window.setInterval(() => {
        if (video.currentTime >= REVEAL_AT) reveal();
      }, 16);
      // Very slow connection: never leave a guest stuck on the envelope.
      safety = window.setTimeout(useStill, 8000);
    };
    const onTime = () => {
      if (video.currentTime > 0) setPainted(true);
      if (video.currentTime > LOOP_START) setStill(false);
    };
    const loop = () => {
      video.currentTime = LOOP_START;
      video.play().catch(() => undefined);
    };
    // Phones pause video when the guest switches apps; carry on when they return.
    const resume = () => {
      if (opened && !document.hidden && video.paused && video.currentTime > 0) {
        video.play().catch(() => undefined);
      }
    };

    window.addEventListener(INTRO_OPENED_EVENT, open);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("ended", loop);
    document.addEventListener("visibilitychange", resume);
    return () => {
      download.abort();
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      window.clearInterval(watch);
      window.clearTimeout(safety);
      window.removeEventListener(INTRO_OPENED_EVENT, open);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("ended", loop);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        src={openingHero}
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className={layer}
      ></video>
      {/* Same picture as the first frame, for the moment before the phone paints the video. */}
      {!painted && <img src={openingPoster} alt="" className={layer} />}
      {still && <img src={heroStill} alt="" className={layer} />}
    </>
  );
};
