import "./hero.css";
import reactLogo from "../assets/react.svg";

const Pages = () => {
    return (
        <section className="heros">
            <div className="heros-content">
                <p>This is why React is more than a library, an architecture,
                    or even an ecosystem.<br /> React is a community. It’s a place where you can ask for help, find opportunities, <br />
                    and meet new friends. You will meet both developers and designers,
                    beginners<br /> and experts, researchers and artists, teachers and students. Our backgrounds  <br />may be very different, but React lets us all create user interfaces together.</p>
                <img src={reactLogo} alt="React Logo" className="hero-logo" height={150} width={200} />


                <h1>React</h1>
                <p> <b>Welcome to the
                    React community</b></p>

                <div className="heros-buttons">
                    <button className="btn primary">Get Started</button>
                    {/* <button className="btn secondary">API Reference</button> */}
                </div>
            </div>
        </section>
    );
};

export default Pages;
