import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import "./App.css";

export default function BlobCursor() {
  const blobsRef = useRef([]);

  useEffect(() => {
    const handleMove = (e) => {
      blobsRef.current.forEach((blob, index) => {
        if (!blob) return;

        gsap.to(blob, {
          x: e.clientX,
          y: e.clientY,
          duration: index === 0 ? 0.1 : 0.5,
          ease: "power3.out",
        });
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div className="blob-container">
      {[60, 125, 75].map((size, index) => (
        <div
          key={index}
          ref={(el) => (blobsRef.current[index] = el)}
          className="blob"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            opacity: 0.6,
          }}
        >
          <div className="inner-dot" />
        </div>
      ))}
    </div>
  );
}