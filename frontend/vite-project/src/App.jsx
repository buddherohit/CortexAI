import { signInWithPopup } from "firebase/auth";
import React from "react";
import { auth, googleProvider } from "./utils/firebase";
import api from "./utils/axios";

function App() {
  const googleLogin = async () => {
    try {
      const data = await signInWithPopup(auth, googleProvider);
      const token = await data.user.getIdToken();
      const res = await api.post("/auth/login", { token });
      console.log("Login success:", res.data);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="w-full h-screen bg-black flex items-center justify-center">
      <button
        className="w-50 h-24 bg-white"
        onClick={googleLogin}
      >
        continue with google
      </button>
    </div>
  );
}

export default App;