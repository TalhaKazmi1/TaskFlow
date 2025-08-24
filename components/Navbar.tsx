/* eslint-disable @typescript-eslint/no-explicit-any */
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

export default function Navbar({ user }: { user: any }) {
  const router = useRouter();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold text-blue-400">TaskFlow</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-300">{user.email || user.displayName}</span>
        <button
          onClick={() => signOut(auth).then(() => router.push("/login"))}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
