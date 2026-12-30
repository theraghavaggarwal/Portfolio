import { TypeAnimation } from "react-type-animation";
import { motion } from "motion/react";

const Speech = () => {
  return (
    <motion.div
      className="bubble-container"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
    >
      <div className="bubble">
        <span className="bubble-label">&gt;_ motto.exe</span>
        <div className="bubble-text">
          <TypeAnimation
            sequence={[
              1000,
              "Code the algorithm of your life yourself.",
              2600,
              "Building practical GenAI, RAG & software systems.",
              2600,
            ]}
            wrapper="span"
            speed={45}
            deletionSpeed={65}
            repeat={Infinity}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Speech;
