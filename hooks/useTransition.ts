"use client";

import {
  TransitionObject,
  UseTransitionOptions,
  UseTransitionReturn,
} from "@/types";
import { useRef } from "react";

export function useTransition(
  { duration }: UseTransitionOptions = { duration: 300 },
): UseTransitionReturn {
  // const [isTransitioning, setIsTransitioning] = useState(false);

  const tick = useRef(0);
  const start = useRef<number | null>(null);
  const animationFrame = useRef<number | null>(null);

  // if (!isTransitioning && clone.current) {
  //   clone.current.remove();
  //   clone.current = null;
  // }

  const startTransition = (
    node: HTMLElement,
    transition: TransitionObject[keyof TransitionObject],
    onTransitionEnd?: () => void,
  ) => {
    if (!transition) return;

    start.current = performance.now();
    const offset = Number(node.style.left.replace("px", ""));
    const target = Number(transition.left);

    animationFrame.current = requestAnimationFrame(function startTransition() {
      if (!start.current) return;
      const now = performance.now();
      tick.current = (now - start.current) / duration;
      const distance = (target - offset) * tick.current;

      if (tick.current < 1) {
        Object.keys(transition).forEach((key) => {
          node.style.setProperty(key, String(offset + distance) + "px");
        });
        animationFrame.current = requestAnimationFrame(startTransition);
      } else {
        tick.current = 1;
        const distance = (target - offset) * tick.current;
        Object.keys(transition).forEach((key) => {
          node.style.setProperty(key, String(offset + distance) + "px");
        });
        start.current = null;
        if (animationFrame.current) {
          cancelAnimationFrame(animationFrame.current);
          animationFrame.current = null;
        }
        onTransitionEnd?.();
        // setIsTransitioning(false);
      }
    });
  };

  return (transitionObject) => {
    const { initial, animate, exit } = transitionObject;
    return (node) => {
      if (!node) return;
      if (initial) {
        Object.keys(initial).forEach((key) => {
          node.style.setProperty(key, String(initial[key]));
        });
      }
      if (animate) {
        startTransition(node, animate);
      }

      return () => {
        if (!node) return;
        const parent = node.parentElement;
        const clone = node.cloneNode(true) as HTMLElement;
        if (parent) {
          parent.insertBefore(clone, node);
        }

        if (animate) {
          Object.keys(animate).forEach((key) => {
            clone?.style.setProperty(key, String(animate[key]));
          });
        }

        if (exit) {
          startTransition(clone, exit, () => {
            clone.remove();
          });
        }
      };
    };
  };
}
