import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Task = {
  id: number;
  title: string;
  completed: boolean;
  tags: string[];
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");
  const [editingId, setEditingId] = useState<number | null>(null);

  // ✅ লোকালস্টোরেজ থেকে ডেটা লোড
  useEffect(() => {
    const saved = localStorage.getItem("bangla_todos");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // ✅ ডেটা লোকালস্টোরেজে সেভ
  useEffect(() => {
    localStorage.setItem("bangla_todos", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ Add / Save Task
  const addTask = () => {
    if (!text.trim()) return;
    const newTask: Task = {
      id: Date.now(),
      title: text.trim(),
      completed: false,
      tags: tagInput.split(",").map((t) => t.trim()).filter(Boolean),
    };
    if (editingId) {
      setTasks(tasks.map((t) => (t.id === editingId ? newTask : t)));
      setEditingId(null);
    } else {
      setTasks([newTask, ...tasks]);
    }
    setText("");
    setTagInput("");
  };

  // ✅ Delete Task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // ✅ Toggle Complete
  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  // ✅ Clear Completed
  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  // ✅ Filter
  const filtered =
    filter === "active"
      ? tasks.filter((t) => !t.completed)
      : filter === "done"
      ? tasks.filter((t) => t.completed)
      : tasks;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
      <h1 className="text-3xl font-extrabold text-center mb-5 text-blue-600">
        📝 বাংলা টু-ডু প্রো
      </h1>

      {/* ইনপুট */}
      <div className="flex flex-col gap-2 mb-4">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="নতুন কাজ লিখুন..."
          className="p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          placeholder="Tags (কমা দিয়ে আলাদা করুন)"
          className="p-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTask}
          className={`px-4 py-2 rounded-xl font-semibold transition ${
            editingId ? "bg-green-600 text-white hover:bg-green-700" : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {editingId ? "Save" : "যোগ করুন"}
        </button>
      </div>

      {/* Filter + Clear */}
      <div className="flex justify-between mb-5 text-sm">
        <div className="flex gap-2">
          {(["all", "active", "done"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-xl transition ${
                filter === f ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {f === "all" ? "সব" : f === "active" ? "অসম্পন্ন" : "সম্পন্ন"}
            </button>
          ))}
        </div>
        <button
          onClick={clearCompleted}
          className="px-3 py-1 bg-red-300 text-red-700 rounded-xl text-sm hover:bg-red-400"
        >
          সম্পন্ন কাজ মুছুন
        </button>
      </div>

      {/* লিস্ট */}
      <ul className="space-y-3">
        <AnimatePresence>
          {filtered.map((t) => (
            <motion.li
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex justify-between items-center p-3 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span
                onClick={() => {
                  toggleTask(t.id);
                  setText(t.title);
                  setTagInput(t.tags.join(","));
                  setEditingId(t.id);
                }}
                className={`cursor-pointer select-none ${
                  t.completed ? "line-through text-gray-400" : "text-gray-800"
                }`}
              >
                {t.title} {t.tags.length > 0 && <span className="text-xs text-gray-500">[{t.tags.join(", ")}]</span>}
              </span>
              <button
                onClick={() => deleteTask(t.id)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
              >
                মুছুন
              </button>
            </motion.li>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-gray-400 mt-6">
            কোনো কাজ নেই 😴
          </motion.p>
        )}
      </ul>

      {/* ফুটার */}
      <div className="text-center text-gray-400 text-xs mt-5">
        তৈরি করেছেন ❤️ তোমার নিজের হাতে — <b>বাংলা React Todo</b>
      </div>
    </div>
  );
}
