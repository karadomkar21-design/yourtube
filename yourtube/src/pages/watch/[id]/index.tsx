
import Comments from "@/components/Comments";
import RelatedVideos from "@/components/RelatedVideos";
import VideoInfo from "@/components/VideoInfo";
import Videopplayer from "@/components/Videopplayer";
import axiosInstance from "@/lib/axiosinstance";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

export default function WatchPage() {
  const router = useRouter();
  const id = router.query.id as string | undefined;

  const [videos, setVideos] = useState<any[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady || !id) return;

    const fetchVideos = async () => {
      setLoading(true);

      try {
        const res = await axiosInstance.get("/video/getall");
        const allVideos = Array.isArray(res.data) ? res.data : [];

        setVideos(allVideos);

        const foundVideo = allVideos.find(
          (vid: any) => String(vid._id) === String(id)
        );

        setSelectedVideo(foundVideo || null);
      } catch (error) {
        console.error("Error fetching video:", error);
        setSelectedVideo(null);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [router.isReady, id]);

  if (!router.isReady || loading) {
    return <div className="p-5">Loading video...</div>;
  }

  if (!selectedVideo) {
    return <div className="p-5">Video not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Videopplayer video={selectedVideo} />
            <VideoInfo video={selectedVideo} />
            <Comments videoId={id} />
          </div>

          <div className="space-y-4">
            <RelatedVideos
              videos={videos.filter(
                (vid) => vid._id !== selectedVideo._id
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
