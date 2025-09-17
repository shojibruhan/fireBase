import { signOut } from "firebase/auth";
import React from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

const Home = () => {
  const navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);

  const handleLogOut = () => {
    console.log("object");
    signOut(auth)
      .then(() => {
        navigate("/login");
        console.log("signed out");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  if (loading) {
    return <p>User Info loading. . .</p>;
  }

  return (
    <div>
      <h1>Welcome, {user.email}</h1>
      <button
        className="bg-black px-3 py-1 text-white rounded-md shadow-md"
        onClick={handleLogOut}
      >
        Log Out
      </button>
    </div>
  );
};

export default Home;
