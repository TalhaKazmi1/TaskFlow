"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { loginWithGoogle } from "@/lib/auth";

export default function TestPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // Add dummy data
      await addDoc(collection(db, "tasks"), {
        title: "My first task 🚀",
        createdAt: new Date(),
      });

      // Fetch all tasks
      const snapshot = await getDocs(collection(db, "tasks"));
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Firestore Test</h1>
      <ul className="mt-4 space-y-2">
        {tasks.map(task => (
          <li key={task.id} className="p-3 rounded bg-gray-100 text-black">
            {task.title}
          </li>
        ))}

        {/* <h1>continue with google</h1> */}
        <button onClick={loginWithGoogle}>continue with google</button>
      </ul>
    </div>
  );
}
