import React, { useRef } from "react";
import dp from "../assets/dp.png";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function SenderMessage({ image, message }) {
  // ye prop apn me message wale area se bheja he , image me image he and msg me message he

  let scroll = useRef(); // ye scroll ke liye he , automatically scroll ho jayega new mess pe
  useEffect(() => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  }, [message, image]);

  const handleImageScroll = () => {
    scroll?.current.scrollIntoView({ behavior: "smooth" });
  };

  const { userData } = useSelector((store) => store.user);
  return (
    <div className=" flex items-start gap-[10px]">
      <div
        className=" w-fit max-w-[500px] px-[20px] py-[10px] flex flex-col gap-[10px] relative ml-auto  z-[100] "
        ref={scroll}
      >
        {image && (
          <img
            src={image}
            alt=""
            className=" w-full max-w-[95px]  h-full max-h-[95px] rounded-lg"
            onLoad={handleImageScroll}
          />
        )}

        {message && (
          <span className=" px-[20px] py-[10px] text-white text-[19px] rounded-tr-none rounded-2xl  bg-[#00ABE4] ">
            {message}
          </span>
        )}
      </div>

      {/* profile img wala div jo mess ke side me pic show karega  */}
      <div
        onClick={() => {
          return navigate("/profile");
        }}
        className=" w-[40px] h-[40px]  rounded-full flex justify-center items-center overflow-hidden shadow-gray-500 shadow-md"
      >
        <img className="h-[100%]" src={userData.image || dp} alt="" />
      </div>
      {/* <img src={dp} alt="" className=" w-[150px]  h-[150px] rounded-lg" /> */}
      {/* <span>hii</span> */}
    </div>
  );
}

export default SenderMessage;

// rounded-tr-none rounded-2xl
// shadow-lg shadow-gray-300

{
  /* <div
  onClick={() => {
    return navigate("/profile");
  }}
  className=" w-[85px] h-[85px] bg-white rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-900 shadow-lg cursor-pointer"
>
  <img className="h-[100%]" src={userData.image || dp} alt="" />
</div>; */
}
