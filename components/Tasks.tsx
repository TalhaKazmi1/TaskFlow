"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";

export default function Tasks() {
  const [tasks, setTasks] = useState<{ id: string; title: string }[]>([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "tasks"), (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        title: doc.data().title as string,
      }));
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, []);

  const handleAddTask = async () => {
    if (!newTask) return;
    await addDoc(collection(db, "tasks"), { title: newTask });
    setNewTask("");
  };

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="New task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border p-2 rounded-lg flex-1"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="p-3 bg-gray-100 rounded-lg text-black">
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
