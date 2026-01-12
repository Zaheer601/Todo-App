import AddTask from '../components/AddTask';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion'; 
const Welcome = () => {
  return (
    <>
      <div className="wrapper h-screen flex flex-col box-border px-6 py-6 sm:py-10 sm:px-6 bg-blue-950 md:flex-row sm:justify-center sm:items-center md:h-screen">
        <div className=" wrapper-img flex-1 box-border ">
          <motion.img
          initial={{x:-500}}
          animate={{x:0}}
          transition={{ duration:2}}
            src="hero.png"
            class=" sm:w-full sm:h-full w-full h-5/6 object-cover"
          />
        </div>
        <motion.div 
        initial={{x:500}}
        animate={{x:0}}
        transition={{duration:2}}
        className="wrapper-content  sm:py-6 sm:flex-1 sm:pr-7">
          <h1 class=" text-5xl sm:text-7xl text-white font-extrabold -mt-5  ">
            Your Task Managment App
          </h1>
          <p class="font-sans font-normal text-white text-1xl py-4 sm:py-6 sm:text-2xl sm:max-w-96">
            Manage your daily task and routine with your new app
          </p>
          <div className="btn-div">
            <Link to="/Signup">
              <button class="bg-red-600 text-white  px-9 py-2 rounded-full font-bold sm:px-14 sm:py-4 sm:mt-4">
                Signup
              </button>
            </Link>
            <Link to="/Login">
              <button class="bg-orange-600 text-white   px-9 py-2 rounded-full mx-3 font-bold sm:px-14 sm:py-4">
                Login
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
     
    </>
  );
};

export default Welcome;
