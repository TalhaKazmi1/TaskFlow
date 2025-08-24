import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase";

// Google login
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    console.log("Google Login Success:", result.user);
    return result.user;
  } catch (error) {
    console.error("Google Login Error:", error);
  }
};

// Email login (we’ll wire it later)
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout Error:", error);
  }
};
