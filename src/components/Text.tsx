
import { useState } from "react";
import { motion } from "framer-motion";

const Text = () => {
  const [text, setText] = useState("");
  const [displayText, setDisplayText] = useState("");

  // যখন text পরিবর্তন হবে, তখন ধীরে ধীরে প্রদর্শন করো
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newText = e.target.value;
    setText(newText);
    setDisplayText(""); // আগের লেখা মুছে নতুন শুরু করো

    let i = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + newText[i]);
      i++;
      if (i >= newText.length) clearInterval(interval);
    }, 50); // প্রতি ৫০ms পর এক অক্ষর করে দেখা যাবে
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-950 text-white">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-3/6 text-center border border-white/20 transition-all hover:shadow-pink-400/40">
        <h1 className="text-3xl font-bold mb-6 tracking-wide">⌨️ Type Something</h1>

        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Write here..."
          className="w-full p-3 text-black rounded-xl outline-none focus:ring-4 focus:ring-pink-400 transition-all shadow-inner"
        />

        {/* Character Counter */}
        <div className="flex justify-between mt-2 text-sm text-white/80">
          <span>{text.length} / 100 characters</span>
          {text && (
            <button
              onClick={() => {
                setText("");
                setDisplayText("");
              }}
              className="text-pink-300 hover:text-yellow-300 transition"
            >
              🔄 Clear
            </button>
          )}
        </div>
        <motion.p
          className="mt-6 text-xl font-semibold text-yellow-300"
          key={displayText}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          আপনি লিখলেন:{" "}
          <span className="text-white font-bold">{text}</span>
        </motion.p>
      </div>
    </div>
  );
};

export default Text;
