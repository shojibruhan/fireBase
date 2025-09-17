import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { registerWithEmailAndPassword } from "../firebase";

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await registerWithEmailAndPassword(email, password);
      console.log(user);
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center p-6 border border-gray-400 bg-cyan-300 w-xl h-1/2 mx-auto mt-20 rounded-md shadow">
      <h1 className="text-3xl my-4 font-bold font-mono mb-5">Register</h1>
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
        <button
          className="bg-black px-3 py-1 rounded-md text-white shadow-md m-auto my-9 hover:bg-gray-600"
          type="submit"
          onClick={handleSubmit}
        >
          Register
        </button>
      </form>
      <p className="my-2 mb-10">
        Already Have an Account?
        <NavLink to="/login" className="underline italic text-blue-800 p-1 ">
          Sign In
        </NavLink>
      </p>
    </div>
  );
};

export default Register;
