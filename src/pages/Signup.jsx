import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../redux/Slices.js/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);

  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(signup({ name:user , email, password }));
    navigate("/AddTask");
  };

  return (
    <div className="wrapper bg-blue-950 h-screen w-full flex justify-center items-center px-4 box-border overflow-hidden">
      <div className="bg-slate-400  max-[660px]:p-6 rounded-2xl  max-[700px]:w-full sm:flex justify-between gap-5 sm:w-4/6">
        <motion.div
         initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2 }}
        className="sm:bg-orange-800 text-white sm:p-6 rounded-xl">
          <h1 className="text-blue-950 sm:text-white text-5xl sm:text-6xl font-extrabold pb-10">
            Sign Up To Onboard
          </h1>
        </motion.div>
        <div className="sm:py-12 sm:px-12">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter Your Name"
              required
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full p-3 bg-slate-300 mb-5 rounded-full"
            />

            <input
              type="email"
              placeholder="Enter Your Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-slate-300 mb-5 rounded-full"
            />

            <input
              type="password"
              placeholder="Choose Your Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-slate-300 mb-5 rounded-full"
            />

            <button
              type="submit"
              className="bg-orange-800 w-full p-3 rounded-full text-white font-bold"
            >
              Sign Up
            </button>
          </form>
          <div className=" pt-4 text-center">
            <Link to="/login">
              <span className="text-blue-950 font-normal ">
                Already have an Account Login
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
