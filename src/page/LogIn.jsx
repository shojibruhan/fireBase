import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { logInWithEmailAndPassword, signInWithGoogle } from "../firebase";

const LogIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogIn = async (e) => {
    e.preventDefault();
    try {
      const response = await logInWithEmailAndPassword(email, password);
      console.log(response);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSocialLogIn = async () => {
    const user = await signInWithGoogle();
    console.log(user);
    navigate("/");
  };
  return (
    <div className="flex flex-col justify-center items-center p-6 border border-gray-400 bg-cyan-300 w-xl h-1/2 mx-auto mt-20 rounded-md shadow">
      <h1 className="text-3xl my-4 font-bold font-mono mb-5">LogIn</h1>
      <form className="flex flex-col">
        <div className="my-1">
          <label htmlFor="email">Email address: </label>
          <input
            type="email"
            id="email"
            value={email}
            placeholder="E-mail Address"
            required
            onChange={(e) => setEmail(e.target.value)}
            className="mx-2 my-2 p-1 border border-gray-600 rounded-sm"
          />
        </div>
        <div className="">
          <label htmlFor="password">Password: </label>
          <input
            type="password"
            id="password"
            value={password}
            placeholder="********"
            required
            onChange={(e) => setPassword(e.target.value)}
            className="mx-2 my-2 p-1 border border-gray-600 rounded-sm"
          />
        </div>
        <div className="flex">
          <button
            className="bg-black px-3 py-1 rounded-md text-white shadow-md m-auto  hover:bg-gray-600"
            type="submit"
            onClick={handleLogIn}
          >
            Log In
          </button>
          <button
            className="bg-gray-600 px-3 py-1 rounded-md text-white shadow-md m-auto  hover:bg-gray-600 flex text-center align-middle"
            type="submit"
            onClick={handleSocialLogIn}
          >
            <img
              width="24"
              height="24"
              src="https://img.icons8.com/fluency/48/google-logo.png"
              alt="google-logo"
              className="py-1"
            />
            <p className="text-center mt-1 ml-3 font-semibold">Google</p>
          </button>
        </div>
      </form>
      <div className="flex justify-between">
        <p className="my-2 w-1/3 text-xs">
          Don't Have any Account?
          <NavLink
            to="/register"
            className="underline italic text-blue-800 p-1 "
          >
            Register
          </NavLink>
        </p>
        <p className="my-2  w-1/3 text-xs">
          Forgot Password?
          <NavLink to="/reset" className="underline italic text-blue-800 p-1 ">
            Reset Password
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default LogIn;
