import "./hero.css";
import reactLogo from "../assets/react.svg";

const Hero = () => {
  return (
    <section className="heros">
      <div className="heros-content">
        <img src={reactLogo} alt="React Logo" className="hero-logo" height={150} width={200} />

        <h1>React</h1>
        <p>The library for web and native user interfaces</p>

        <div className="heros-buttons">
          <button className="btn primary">Learn React</button>
          <button className="btn secondary">API Reference</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
