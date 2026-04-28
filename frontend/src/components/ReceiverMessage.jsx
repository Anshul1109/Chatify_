import React, { useRef } from "react";
import dp from "../assets/dp.png";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function ReceiverMessage({ image, message }) {
  let scroll = useRef();

  useEffect(() => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  };

  const { selectedUser } = useSelector((store) => store.user);
  return (
    <div className=" flex items-start gap-[10px]">
      {/* profile img wala div jo mess ke side me pic show karega  */}
      <div
        onClick={() => {
          return navigate("/profile");
        }}
        className=" w-[40px] h-[40px]  rounded-full flex justify-center items-center overflow-hidden shadow-gray-500 shadow-md"
      >
        <img className="h-[100%]" src={selectedUser.image || dp} alt="" />
      </div>

      {/* ek or div bna or uske ander rakh do baki ke dono  */}

      <div
        className="w-fit max-w-[500px] px-[20px] py-[10px] bg-[#00abe4b9]  flex flex-col gap-[10px]  rounded-tl-none rounded-2xl relative left-0  "
        ref={scroll}
      >
        {image && (
          <img
            src={image}
            alt=""
            className=" w-full max-w-[95px] h-full max-h-[95px] rounded-lg"
            onLoad={handleImageScroll}
          />
        )}

        {message && (
          <span className="text-white text-[19px] rounded-tl-none rounded-2xl">
            {message}
          </span>
        )}
      </div>

      {/* <img src={dp} alt="" className=" w-[150px]  h-[150px] rounded-lg" /> */}
      {/* <span>hii</span> */}
    </div>
  );
}

export default ReceiverMessage;
