import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { sendPasswordReset } from "../firebase";

const Reset = () => {
  const [email, setEmail] = useState("");
  return (
    <div className="flex flex-col justify-center items-center p-6 border border-gray-400 bg-cyan-300 w-xl h-1/2 mx-auto mt-20 rounded-md shadow">
      <h1 className="text-3xl my-4 font-bold font-mono mb-5">
        Reset Your Password
      </h1>
      <div>
        <input
          type="email"
          id="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mx-2 my-2 p-1 border border-gray-600 rounded-sm"
        />
        <button
          onClick={() => sendPasswordReset(email)}
          className="bg-black px-3 py-1 rounded-md shadow-md text-white hover:bg-gray-700 font-semibold"
        >
          Send Password Reset Email
        </button>
      </div>
      <p className="my-2 text-xs">
        Don't Have any Account?
        <NavLink to="/register" className="underline italic text-blue-800 p-1 ">
          Register
        </NavLink>
      </p>
    </div>
  );
};

export default Reset;
