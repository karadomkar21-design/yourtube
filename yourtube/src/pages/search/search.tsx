
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Videocard from "@/components/videocard";
import axiosInstance from "@/lib/axiosinstance";

const Search = () => {
  const router = useRouter();

  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchQuery = router.query.q;

  useEffect(() => {
    if (!router.isReady) return;

    const fetchVideos = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axiosInstance.get("/video/getall");

        const allVideos = Array.isArray(response.data)
          ? response.data
          : [];

        const query = String(searchQuery || "").trim().toLowerCase();

        const filteredVideos = allVideos.filter((video: any) => {
          return (
            video.videotitle?.toLowerCase().includes(query) ||
            video.filename?.toLowerCase().includes(query) ||
            video.videochanel?.toLowerCase().includes(query)
          );
        });

        setVideos(filteredVideos);
      } catch (err) {
        console.error("Search error:", err);
        setError("Unable to load videos. Please try again.");
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [router.isReady, searchQuery]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-6">
        Search results for: {String(searchQuery || "")}
      </h1>

      {loading ? (
        <p>Loading videos...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {videos.map((video: any) => (
            <Videocard key={video._id} video={video} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">
          No videos found. Try another search.
        </p>
      )}
    </div>
  );
};

export default Search;
