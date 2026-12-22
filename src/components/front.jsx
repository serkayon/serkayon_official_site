
import "./front.css";

const NAME = "Every Industry Deserves IoT";

function Front({ onFinish }) {
  return (
    <section
      className="front-intro"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.style.pointerEvents = "none";
          onFinish?.();
        }
      }}
    >
      <div className="front-glow" aria-hidden="true" />

      <div className="front-content">
        <h1 className="name" aria-label={NAME}>
          {NAME.split("").map((letter, index) => (
            <span
              key={index}
              style={{ "--i": index }}
              aria-hidden="true"
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}

export default Front;
