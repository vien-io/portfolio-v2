
import { motion } from "motion/react";

interface AnimatedNameProps {
  name?: string;
  className?: string;
}

export default function AnimatedName({
  name = "Vienry Omania",
  className = "",
}: AnimatedNameProps) {
  return (
    <div className="overflow-hidden">
      <motion.h1
        className={className}
        initial={{
          y: "110%",
          opacity: 0,
          filter: "blur(8px)",
        }}
        animate={{
          y: "0%",
          opacity: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 1.2,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {name}
      </motion.h1>
    </div>
  );
}
