import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Count = () => {
  const [count, setCount] = useState(0);
  const [displayCount, setDisplayCount] = useState(0);

  // Smooth number animation
  useEffect(() => {
    let frame = 0;
    const duration = 20; // যত বেশি, তত স্মুথ হবে
    const diff = count - displayCount;

    if (diff === 0) return;

    const update = () => {
      frame++;
      const progress = frame / duration;
      const newCount = displayCount + diff * progress;
      setDisplayCount(Math.round(newCount));
      if (frame < duration) requestAnimationFrame(update);
      else setDisplayCount(count);
    };
    requestAnimationFrame(update);
  }, [count]);

  const Decrease = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl text-center w-80 border border-white/20">
        <h1 className="text-4xl font-bold mb-6 tracking-wide">
          Counter:{" "}
          <motion.span
            key={displayCount}
            initial={{ scale: 0.6, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="inline-block text-yellow-300"
          >
            {displayCount}
          </motion.span>
        </h1>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full text-lg font-semibold transition-transform transform hover:scale-110 hover:shadow-lg cursor-pointer"
          >
            ➕ Increase
          </button>

          <button
            onClick={Decrease}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full text-lg font-semibold transition-transform transform hover:scale-110 hover:shadow-lg cursor-pointer"
          >
            ➖ Decrease
          </button>
        </div>

        <button
          onClick={() => setCount(0)}
          className="mt-6 px-8 py-3 bg-gray-700 hover:bg-gray-800 text-white rounded-full text-lg font-semibold transition-transform transform hover:scale-110 hover:shadow-lg cursor-pointer"
        >
          🔁 Reset
        </button>
      </div>

      <p className="mt-8 text-sm text-white/80 animate-pulse">
        ✨ Smooth Animated Counter ✨
      </p>
    </div>
  );
};

export default Count;
