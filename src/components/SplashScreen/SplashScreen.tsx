
import { useEffect, useState } from "react";
import { Container } from "./styles";

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const text = "AUTO HOSTING";
  const [visibleCount, setVisibleCount] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (visibleCount < text.length) {
      const timer = window.setTimeout(() => {
        setVisibleCount((prev) => prev + 1);

        if (text[visibleCount] !== " ") {
          const audio = new Audio("/typing.mp3");
          audio.volume = 0.2;
          audio.play().catch(() => {});
        }
      }, 150);

      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIsFading(true);

      const finishTimer = window.setTimeout(onFinish, 400);

      return () => window.clearTimeout(finishTimer);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [visibleCount, onFinish, text]);

  return (
    <Container className={isFading ? "splash-container fade-out" : "splash-container"}>
      <div className="subtitle">DEPSSTORE PRODUCTION</div>

      <div className="title-wrapper">
        {text.split("").map((char, index) => {
          const isVisible = index < visibleCount;

          if (char === " ") {
            return isVisible ? (
              <span key={index} className="space" />
            ) : null;
          }

          return (
            <span
              key={index}
              className="letter"
              style={{
                animationPlayState: isVisible ? "running" : "paused",
              }}
            >
              {isVisible ? char : ""}
            </span>
          );
        })}
      </div>
    </Container>
  );
}
