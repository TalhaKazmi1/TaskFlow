/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Tasks from "@/components/Tasks";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 bg-gray-100 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white shadow rounded-lg p-4">
              <h2 className="text-lg font-bold mb-4 text-blue-500">To Do</h2>
              <Tasks />
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h2 className="text-lg font-bold mb-4 text-blue-500">
                In Progress
              </h2>
              {/* Add drag-and-drop functionality here */}
            </div>
            <div className="bg-white shadow rounded-lg p-4">
              <h2 className="text-lg font-bold mb-4 text-blue-500">
                Completed
              </h2>
              {/* Add drag-and-drop functionality here */}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
