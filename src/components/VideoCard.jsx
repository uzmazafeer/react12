import { FaPlay, FaHeart } from "react-icons/fa";

const VideoCard = () => {
  return (
    <div className="video-card">
      <div className="thumbnail">
        <FaPlay />
      </div>

      <div className="video-info">
        <h3>My video</h3>
        <p>Video description</p>
      </div>

      <FaHeart className="heart" />
    </div>
    
  );
};

export default VideoCard;
