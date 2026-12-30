import React from "react";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1];

const itemVariants = {
  rise: {
    hidden: { y: "0.85em", opacity: 0, filter: "blur(6px)" },
    visible: { y: "0em", opacity: 1, filter: "blur(0px)", transition: { duration: 0.62, ease: EASE_OUT } },
  },
  mask: {
    hidden: { y: "105%", rotateX: -18, opacity: 0 },
    visible: { y: "0%", rotateX: 0, opacity: 1, transition: { duration: 0.72, ease: EASE_OUT } },
  },
  drift: {
    hidden: { x: -18, y: 12, opacity: 0, filter: "blur(8px)" },
    visible: { x: 0, y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.72, ease: EASE_OUT } },
  },
  pop: {
    hidden: { scale: 0.72, y: 20, opacity: 0, filter: "blur(8px)" },
    visible: { scale: 1, y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.64, ease: EASE_OUT } },
  },
  scatter: {
    hidden: { x: 22, y: -14, rotate: 3, opacity: 0, filter: "blur(5px)" },
    visible: { x: 0, y: 0, rotate: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.66, ease: EASE_OUT } },
  },
  type: {
    hidden: { y: 0, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.18, ease: "linear" } },
  },
};

function splitWords(line) {
  return line.split(/(\s+)/).filter(Boolean);
}

export function AnimatedText({
  as = "span",
  text,
  lines,
  className = "",
  lineClassName = "block overflow-hidden",
  mode = "words",
  variant = "rise",
  delay = 0,
  once = true,
}) {
  const MotionTag = motion[as] || motion.span;
  const textLines = lines || String(text || "").split("\n");
  const label = textLines.join(" ");
  const tokenVariants = itemVariants[variant] || itemVariants.rise;
  const stagger = mode === "letters" || variant === "type" ? 0.018 : 0.045;

  return (
    <MotionTag
      className={className}
      aria-label={label}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.55 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {textLines.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} className={lineClassName} aria-hidden="true">
          {(mode === "letters" ? [...line] : splitWords(line)).map((part, index) => (
            <motion.span
              key={`${part}-${index}`}
              className="inline-block whitespace-pre"
              variants={tokenVariants}
            >
              {part}
            </motion.span>
          ))}
        </span>
      ))}
    </MotionTag>
  );
}

export function AnimatedInlineText({ text, className = "", delay = 0 }) {
  return (
    <motion.span
      className={className}
      initial={{ y: 8, opacity: 0, filter: "blur(5px)" }}
      whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.span>
  );
}
