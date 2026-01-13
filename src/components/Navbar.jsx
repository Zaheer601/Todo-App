import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion';
const Navbar = () => {
  return (
    <>
      <div className="w-full flex justify-between bg-blue-950 items-center sm:px-16 sm:py-2 box-border overflow-hidden px-4 sm:pb-0">
        <Link to="/">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2 }}
            className=" flex items-center gap-1 "
          >
            <logo>
              <img src="to-do-list.png" width="50px" alt='Todo'/>
            </logo>

            <span className=" sm:block text-xl text-white font-sans font-extrabold hidden">
              Todo App
            </span>
          </motion.div>
        </Link>

        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 3 }}
          className="flex items-center gap-1 sm:gap-4 "
        >
          <span className="text-white text-sm sm:text-lg font-extrabold ">
            Help Center
          </span>
          <Link to="/signup">
            <button className="bg-orange-800 text-sm px-4 py-2 sm:text-lg font-extrabold text-white sm:px-4 sm:py-2 rounded-full">
              Try For Free
            </button>
          </Link>
        </motion.div>
      </div>
    </>
  );
}

export default Navbar
