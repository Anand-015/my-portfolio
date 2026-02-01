import { useEffect, useState } from "react";
import profile from "../assets/Anand.jpeg";

function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "HI, I am Anand A  Jain";
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        // Blink cursor after typing is complete
        setInterval(() => {
          setShowCursor((prev) => !prev);
        }, 530);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-photo">
        <img src={profile} alt="Anand" />
      </div>
      <div className="hero-left">
        <h1 className="typing-text">
          {displayText}
          <span className="cursor">{showCursor ? "|" : ""}</span>
        </h1>

        <div className="hero-info">
          <h3>Computer Science Engineering Student</h3>

          <p>
            I'm a passionate learner focused on building clean and simple web
            experiences using modern technologies.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;

