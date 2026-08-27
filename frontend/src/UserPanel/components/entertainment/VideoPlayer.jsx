import React from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import Title from "../../shared/Title";

const VideoPlayer = ({data}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const extractVideoId = (url) => {
    const regex = /(?:v=|\/)([0-9A-Za-z_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const videoId = extractVideoId(data.eventVideo);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="w-full lg:w-2/3 py-4">
      <Title fontSize="text-2xl mb-4" text="Video" />
      {/* Video Container */}
      <div className="relative h-[430px] max-w-[790px] rounded-lg overflow-hidden">
        {/* Conditional Overlay */}
        {!isPlaying && <div className="absolute inset-0 bg-black/40 z-[1]" />}

        {/* YouTube iframe */}
        <div className="relative w-full h-full">
          <iframe
            className="w-full h-full object-cover"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=${
              isPlaying ? 1 : 0
            }&mute=${
              isMuted ? 1 : 0
            }&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1&loop=1&playlist=${videoId}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-6 left-6 z-[2] flex space-x-4">
          <button
            onClick={togglePlay}
            className="p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white" />
            )}
          </button>
          <button
            onClick={toggleMute}
            className="p-2 bg-black/50 rounded-full hover:bg-black/70 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-6 h-6 text-white" />
            ) : (
              <Volume2 className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
