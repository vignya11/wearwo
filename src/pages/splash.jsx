import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./splash.css";

function Splash() {

  const navigate = useNavigate();

  const [progress, setProgress] = useState(0);


  useEffect(() => {

    const timer = setInterval(() => {

      setProgress((prev) => {

        if(prev >= 100){

          clearInterval(timer);

          setTimeout(() => {
            navigate("/login");
          },500);

          return 100;

        }

        return prev + 2;

      });

    },50);


    return () => clearInterval(timer);

  },[navigate]);


  return (

    <div className="splash-page">


      {/* Animated Background */}

      <div className="splash-particles">

        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>

      </div>



      <motion.div

        className="splash-content"

        initial={{
          opacity:0,
          scale:.5
        }}

        animate={{
          opacity:1,
          scale:1
        }}

        transition={{
          duration:1
        }}

      >


        <motion.img

          src="/logo.png"

          alt="WEARORA"

          className="splash-logo"

          animate={{

            y:[0,-15,0]

          }}

          transition={{

            duration:2,

            repeat:Infinity

          }}

        />


        <motion.h1

          initial={{
            opacity:0,
            y:40
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            delay:.5
          }}

        >

          WEARORA

        </motion.h1>



        <motion.p

          initial={{
            opacity:0
          }}

          animate={{
            opacity:1
          }}

          transition={{
            delay:1
          }}

        >

          Style Meets Innovation

        </motion.p>



        <div className="loading-box">


          <div className="loading-bar">

            <motion.div

              className="loading-progress"

              animate={{
                width:`${progress}%`
              }}

            />


          </div>


          <span>

            {progress}% Loading...

          </span>


        </div>


      </motion.div>


    </div>

  );

}


export default Splash;