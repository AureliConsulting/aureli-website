import { useRef } from "react";
import type { VideoHTMLAttributes } from "react";

type InlineVideoProps = Pick<VideoHTMLAttributes<HTMLVideoElement>, "width" | "height" | "poster" | "aria-label"> & {
  src: string;
};

export function InlineVideo({ src, ...props }: InlineVideoProps) {
  const hasPlayed = useRef(false);

  return (
    <video
      {...props}
      controls
      playsInline
      preload="none"
      onPlay={({ currentTarget: video }) => {
        if (hasPlayed.current) return;
        hasPlayed.current = true;
        video.muted = false;
        if (video.volume === 0) video.volume = 1;
      }}
    >
      <source src={src} type="video/mp4" />
      <a href={src}>Download video</a>
    </video>
  );
}
