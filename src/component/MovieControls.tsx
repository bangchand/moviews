"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Play, Plus, Check } from "lucide-react";
import { addToWatchlist, getAccountStates } from "@/api/account";
import { getAccountDetails } from "@/api/account";
import Modal from "./Modal";
import { MovieVideo } from "@/types/video";

type Props = {
  movieId: number;
  videos: MovieVideo[];
  mediaType?: "movie" | "tv";
};

export default function MovieControls({ movieId, videos, mediaType = "movie" }: Props) {
  const router = useRouter();
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [userSession, setUserSession] = useState<string | null>(null);

  useEffect(() => {
    // Find a trailer (Youtube & Trailer type preferred)
    const trailer = videos.find(v => v.site === "YouTube" && v.type === "Trailer") || 
                    videos.find(v => v.site === "YouTube");
    if (trailer) {
      setTrailerKey(trailer.key);
    }

    // Check watchlist status
    const sessionId = localStorage.getItem("tmdb_session_id");
    if (sessionId) {
      setUserSession(sessionId);
      getAccountStates(movieId, sessionId, mediaType).then(res => {
        setInWatchlist(res.watchlist);
      }).catch(err => console.error("Failed to check status", err));
    }
  }, [movieId, videos, mediaType]);

  const handleWatchlistToggle = async () => {
    if (!userSession) {
      alert("Please login to add to watchlist!");
      return;
    }

    setLoading(true);
    try {
      const user = await getAccountDetails(userSession); // Need account ID
      await addToWatchlist(user.id, userSession, movieId, mediaType, !inWatchlist);
      setInWatchlist(!inWatchlist);
    } catch (error) {
      console.error("Failed to update watchlist", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4 mb-8">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-300 hover:text-primary transition pr-4 border-r border-white/20"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* Watchlist Button */}
      <button
        onClick={handleWatchlistToggle}
        disabled={loading}
        className={`
          flex items-center gap-2 px-6 py-3 rounded-full font-medium transition active:scale-95
          ${inWatchlist 
            ? "bg-green-600 hover:bg-green-700 text-white" 
            : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10"
          }
        `}
      >
        {inWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
      </button>

      {/* Trailer Button */}
      {trailerKey && (
        <button
          onClick={() => setShowTrailer(true)}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-teal-600 text-white font-medium transition shadow-lg shadow-primary/25 active:scale-95"
        >
          <Play className="w-5 h-5 fill-current" />
          Play Trailer
        </button>
      )}

      {/* Trailer Modal */}
      <Modal 
        isOpen={showTrailer} 
        onClose={() => setShowTrailer(false)} 
        title="Official Trailer"
      >
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-black">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="border-none"
          ></iframe>
        </div>
      </Modal>
    </div>
  );
}
