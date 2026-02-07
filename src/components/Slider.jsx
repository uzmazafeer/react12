import "./second.css";
import VideoCard from "./VideoCard";

const Slider = () => {
  return (
    <section className="heroe">
      <h1>Create user interfaces<br />from components</h1>

      <p className="heroe-text">
        React lets you build user interfaces out of individual pieces called
        components. Create your own React components like
        <span> Thumbnail</span>, <span> LikeButton</span>, and <span> Video</span>.
        Then combine them into entire screens, pages, and apps.
      </p>

      <div className="heroe-content">
        {/* Code Box */}
        <div className="code-box">
          <div className="code-header">Video.js</div>
          <pre>
{function Video({ video }) {
  return (
    <div>
      <Thumbnail video={video} />
      <a href={video.url}>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </a>
      <LikeButton video={video} />
    </div>
  );
}}
          </pre>
        </div>

        {/* UI Card */}
        <VideoCard />
      </div>
      <p className="hero-footer-text">Whether you work on your own or with thousands of other developers, using <br />
       React feels the same. It is designed to let you seamlessly combine components <br />
        written by independent people, teams, and organizations.</p>
    </section>

    
  );
};

export default Slider;
