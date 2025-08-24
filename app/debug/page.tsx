"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function DebugPage() {
  const [output, setOutput] = useState<string>("");

  useEffect(() => {
    const test = async () => {
      try {
        console.log("🔥 Firebase Project ID:", db.app.options.projectId);
        setOutput("Project ID: " + db.app.options.projectId);

        // Try a simple Firestore read (without addDoc)
        const snap = await getDocs(collection(db, "debugTest"));
        console.log("✅ Fetched docs:", snap.docs.map(d => d.id));
        setOutput(prev => prev + " | Docs fetched: " + snap.docs.length);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error("❌ Firebase error", err);
        setOutput("Error: " + err.message);
      }
    };
    test();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Firebase Debug</h1>
      <p className="mt-4">{output}</p>
    </div>
  );
}
