"use client";

import { useTransition } from "@/hooks/useTransition";
import { useState } from "react";

export default function Animated() {
  const transition = useTransition({ duration: 100 });
  const [isVisible, setIsVisible] = useState(true);

  return (
    <>
      {isVisible && (
        <div
          data-testid="animated"
          ref={transition({
            initial: { left: 0 },
            animate: { left: 100 },
            exit: { left: 0 },
          })}
          className="w-40 h-40 relative bg-red-300"
        />
      )}
      <button onClick={() => setIsVisible(!isVisible)}>Toggle</button>
    </>
  );
}
