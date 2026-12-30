import React, { useState, useEffect } from "react";

export function TextDecryptor({
  text = "",
  speed = 28,
  delay = 0,
  className = "",
  onComplete,
}) {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@!$%&";

  useEffect(() => {
    let timeout;
    let interval;
    let iteration = 0;

    timeout = setTimeout(() => {
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              if (char === " " || char === "\n") return char;
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          if (onComplete) onComplete();
        }

        iteration += 1 / 2;
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, speed, delay, onComplete]);

  return <span className={className}>{displayText || text}</span>;
}
