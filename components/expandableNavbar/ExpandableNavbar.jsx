"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, easeIn } from "framer-motion";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

const ExpandableNavbar = ({
  logo,
  initialWidth,
  finalWidth,
  easing,
  animationDuration,
  closeOnOutsideClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (closeOnOutsideClick === false) {
        return;
      }

      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, closeOnOutsideClick]);

  const variants = {
    open: {
      width: `${finalWidth || 1385}px`,
      height: "500px",

      transition: {
        width: {
          duration: 1,
          ease: [0.25, 0.1, 0.25, 1],
        },
        height: {
          delay: 1,
          duration: 0.8,
          ease: [0.25, 0.1, 0.25, 1],
        },
      },
    },

    closed: {
      width: `${initialWidth || 645}px`,
      height: "60px",
      transition: {
        width: {
          delay: 0.8,
          duration: 1,
          ease: "easeInOut",
        },
        height: {
          delay: 0,
          duration: 0.8,
          ease: "easeInOut",
        },
      },
    },
  };

  return (
    <div ref={ref} className="flex fixed w-full flex-col top-20 z-10 gap-0 items-center">
      <motion.div
        className="bg-[#201D1D] text-white flex flex-col justify-start gap-4 items-center overflow-hidden max-w-350 "
        initial={{
          width: `${initialWidth || 645}px`,
          height: `60px`,
        }}
        variants={variants}
        animate={isOpen ? "open" : "closed"}
        trasition={{
          duration: animationDuration || 2,
          ease: easing || [0.77, 0, 0.18, 1],
        }}
      >
        {/* Main Nav */}
        <div className="w-full h-15 p-2 bg-[#201D1D] rounded-sm text-white flex justify-between items-center">
          <div className="h-full  w-[33%] flex justify-start items-center">
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="h-full flex justify-center items-center gap-2 cursor-pointer px-2 rounded-sm hover:bg-[#2D2A2A] "
            >
              <MenuIcon isOpen={isOpen} />{" "}
              <span className="font-medium">Menu</span>
            </div>
          </div>

          <div className="h-full w-[33%] flex justify-center items-center gap-2 tracking-tighter">
            <h1 className="font-bold lg:text-3xl text-xl cursor-pointer uppercase">
              {logo || "yash"}
            </h1>
          </div>

          <div className="h-full w-[33%] flex justify-end items-center">
            <div className="h-full w-52 flex justify-end items-center">
              <div className="w-[40%] h-full bg-[#4F4C4C] rounded-full flex cursor-pointer justify-center items-center text-white overflow-hidden group">
                <AnimatedText text="Login" />
              </div>
              <div className="w-[35%] h-full bg-[#A1FF62] rounded-s  flex cursor-pointer justify-center items-center text-black">
                <AnimatedText text="Join" />
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isOpen === true && (
            <motion.div
              exit={{ opacity: 0 }}
              className="w-full flex px-4 justify-between items-center h-100"
            >
              {/* Explore */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.5,
                  duration: 0.5,
                  ease: easing || [0.77, 0, 0.18, 1],
                }}
                className="h-full w-full p-8 gap-6 flex flex-col justify-center items-center text-white bg-[#2A2727] rounded-xl"
              >
                <div className="w-full px-2 flex justify-start items-start">
                  <span className="text-md select-none text-[#CBCBCB] font-medium">
                    Explore
                  </span>
                </div>

                <div className="w-full h-full flex flex-col justify-start items-center">
                  {[
                    { name: "Home", link: "/" },
                    { name: "More Components", link: "/" },
                    { name: "Community", link: "/" },
                    { name: "Know more", link: "/" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="w-full px-2 py-4 cursor-pointer border-b border-[#4c4c4c] flex flex-col gap-0 justify-center items-start group"
                    >
                      <span className="text-2xl flex flex-col items-end group-hover:items-start text-[#f4f4f4] font-medium">
                        {item.name}
                        <div className="w-0 h-0.5 bg-white group-hover:w-full transition-all duration-600 ease-in-out"></div>
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Know  more */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 2.5,
                  duration: 0.5,
                  ease: easing || [0.77, 0, 0.18, 1],
                }}
                className="h-full w-full p-8 gap-6 lg:flex hidden flex-col justify-center items-center text-white rounded-xl"
              >
                <div className="w-full px-2 flex justify-start items-start">
                  <span className="text-md select-none text-[#CBCBCB] font-medium">
                    Know More
                  </span>
                </div>

                <div className="w-full h-full flex flex-col justify-start items-center relative">
                  {[
                    { name: "About us", link: "/" },
                    { name: "Our Journey", link: "/" },
                    { name: "Pricing", link: "/" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="w-full px-2 py-4 cursor-pointer border-b border-[#4c4c4c] flex flex-col gap-0 justify-center items-start group relative"
                    >
                      <span className="text-2xl flex flex-col items-end group-hover:items-start text-[#f4f4f4] font-medium">
                        {item.name}

                        <div className="w-0 h-0.5 bg-white group-hover:w-full transition-all duration-600 ease-in-out"></div>
                      </span>
                    </div>
                  ))}

                  {/* Socials */}
                  <div className="w-full flex bottom-0 gap-2 absolute justify-start items-center">
                    {[
                      {
                        icon: (
                          <FaInstagram
                            size={24}
                            className="text-white"
                            color="white"
                          />
                        ),
                        link: "https://www.facebook.com/",
                      },
                      {
                        icon: (
                          <FaFacebook
                            size={24}
                            className="text-white"
                            color="white"
                          />
                        ),
                        link: "https://www.facebook.com/",
                      },
                      {
                        icon: (
                          <FaTwitter
                            size={24}
                            className="text-white"
                            color="white"
                          />
                        ),
                        link: "https://www.facebook.com/",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className={`w-12 h-12 bg-[#4e4949] overflow-hidden cursor-pointer flex justify-center items-center rounded-full relative group `}
                      >
                        {item.icon}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Coming soon */}
              <motion.div
                className="h-full w-full p-8 gap-16 lg:flex hidden flex-col justify-between items-center text-white bg-[#2A2727] hover:bg-[#312E2E] rounded-xl trasnition-all duration-300 cursor-pointer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 3,
                  duration: 0.5,
                  ease: "easeInOut",
                  ease: easing || [0.77, 0, 0.18, 1],
                }}
              >
                <div className="w-full px-2 flex justify-center items-start">
                  <span className="text-md px-4 bg-[#6840FF] py-2 rounded-md select-none text-[#ffff] font-medium">
                    Coming Soon
                  </span>
                </div>

                <div className="w-full h-full flex flex-col gap-6 justify-start items-center">
                  <div className="flex w-full items-center justify-center">
                    {/* Pentagon (SVG) */}
                    <div className="relative z-10 -mr-4 w-16 h-16 sm:w-16 sm:h-16 md:w-12 md:h-12">
                      <svg
                        viewBox="0 0 100 100"
                        className="w-full h-full"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <polygon
                          points="50,5 97,36 80,91 20,91 3,36"
                          fill="#a855f7"
                        />
                      </svg>
                    </div>

                    {/* Square */}
                    <div
                      className="
          relative z-20
          w-16 h-16
          bg-amber-400
          rounded-sm
          sm:w-16 sm:h-16
          md:w-12 md:h-12
        "
                    />

                    {/* Circle */}
                    <div
                      className="
          relative z-10
          w-16 h-16
          rounded-full
          bg-sky-500
          -ml-4
          sm:w-16 sm:h-16
          md:w-12 md:h-12
        "
                    />
                  </div>

                  <h1 className="w-full text-3xl text-center font-bold">
                    More Creative Components on the way.
                  </h1>

                  <button className="px-4 py-2 bg-[#F4F4F4] cursor-pointer rounded-sm text-black font-medium">
                    Know more
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const MenuIcon = ({ isOpen }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="#ffffff"
    >
      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
      <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></g>
      <g id="SVGRepo_iconCarrier">
        {" "}
        <g id="Menu / Menu_Duo_LG">
          {" "}
          <path
            id="Vector"
            d="M3 15H21M3 9H21"
            stroke="#fffff2"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>{" "}
        </g>{" "}
      </g>
    </svg>
  );
};

const AnimatedText = ({ text }) => {
  return (
    <div className="group h-14 overflow-hidden cursor-pointer">
      <div className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
        <p className="text-[17px] font-medium h-14 flex items-center">
          {text || "No Text"}
        </p>

        <p className="text-[17px] font-medium h-14 flex items-center">
          {text || "No Text"}
        </p>
      </div>
    </div>
  );
};

export default ExpandableNavbar;
