import { useState } from "react";

interface Todo {
  id: number;
  title: string;
  priority: "low"| "medium" | "high";
  completed: boolean;
}

const App = () => {
  const [title, setTitle] = useState("");
  const [todo, setTodo] = useState<Todo[]>([]);
   const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");


  const addTodo = () => {
    if(!title.trim())return;
    setTodo([...todo, {id: Date.now(), title, priority, completed: false}]);
    setTitle("");
    setPriority("medium")
  }

    const toggleComplete = (id: number) => {
    setTodo(todo.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };
  

  return (
    <div className="p-6">
       <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="নতুন টাস্ক" className="p-2 border rounded mr-2"/>
        <select value={priority} onChange={e => setPriority(e.target.value as any)} className="p-2 border rounded mr-2">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
         <button onClick={addTodo} className="px-3 py-1 bg-blue-500 text-white rounded">Add</button>
         
          <ul className="mt-4">
         {todo.map(t => 
            <li key={t.id} className={`flex justify-between mb-2 ${t.completed ? "line-through text-gray-400" : "" }`}>
              {t.title}{t.priority}
              <button onClick={() => toggleComplete(t.id)}  className="px-2 py-1 bg-green-500 text-white rounded">Toggle</button>
            </li>
             )
         }
           </ul>
        
    </div>
  )
}

export default App
