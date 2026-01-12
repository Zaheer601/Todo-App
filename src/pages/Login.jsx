import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';
import { login } from '../redux/Slices.js/authSlice';
import { useSelector,useDispatch } from 'react-redux';
const Login = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const auth = useSelector((state) => state.auth);
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = (e) => {
    e.preventDefault();

    dispatch(login({ name:user, password:password }));
    navigate("/Dashboard");
  };


  return (
    <>
      <div className="wrapper bg-blue-950 h-screen w-full flex justify-center items-center p-5 box-border">
        <div className="bg-slate-400  max-[660px]:p-6 rounded-2xl  max-[700px]:w-full sm:flex justify-between gap-5 sm:w-4/6">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2 }}
            className="sm:bg-orange-800 text-white sm:p-6 rounded-xl"
          >
            <h1 class="text-blue-950 sm:text-white sm:text-6xl text-5xl font-extrabold pb-10">
              Login To Dashboard
            </h1>
          </motion.div>
          <div className="sm:py-20 sm:px-12">
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Enter Your Name"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
                class="w-full p-3  bg-slate-300 mb-4 rounded-full shadow-red-950 placeholder:text-gray-700 placeholder:font-sans placeholder:font-light"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                class="w-full p-3   bg-slate-300 mb-4 rounded-full shadow-red-950 placeholder:text-gray-700 placeholder:font-sans placeholder:font-light"
              />
              {/* <Link to="/Dashboard"> */}
              <button
                type="submit"
                class="bg-orange-800 w-full p-3 rounded-full text-white font-sans font-bold text-lg"
              >
                Login
              </button>
            </form>
            <div className=" pt-4 text-center">
              <Link to="/signup">
                <span className="text-blue-950 font-normal ">
                  Dont Have The Account Signup
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login
