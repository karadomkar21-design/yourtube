
"use client";

import { useRef, useEffect } from "react";

interface VideoPlayerProps {
  video: {
    _id: string;
    videotitle: string;
    filepath: string;
  };
}

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoPath = video?.filepath?.replace(/\\/g, "/");

  const videoUrl = videoPath
    ? `${BACKEND_URL}/${videoPath.replace(/^\/+/, "")}`
    : "";

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [videoUrl]);

  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden">
      <video
        key={video._id}
        ref={videoRef}
        src={videoUrl}
        className="w-full h-full"
        controls
        playsInline
        preload="metadata"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
