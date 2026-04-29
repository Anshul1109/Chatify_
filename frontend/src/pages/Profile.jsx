import React, { useRef, useState } from "react";
import dp from "../assets/dp.png";
import { BsCamera } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { serverUrl } from "../main";
import axios from "axios";
import { setUserData } from "../redux/userSlice";
// import { Link } from "react-router-dom";
// import { FormData } from "FormData";

function Profile() {
  let { userData } = useSelector((state) => {
    // userData le rhe he store se
    return state.user;
  });

  let navigate = useNavigate();
  let [name, setName] = useState(userData.name || ""); // user ka name set ho rha he , if username he toh woh set ho jaye warna empty string ho jaye
  let [frontendImage, setFrontendImage] = useState(userData.image || dp); // user ki img ho toh woh set ho jaye warna dp set ho jaye
  let [backendImage, setBackendImage] = useState(null);
  let image = useRef();

  let dispatch = useDispatch(); // store pe data bhejne ke liye
  let [saving, setSaving] = useState(false);

  const handleImage = (e) => {
    // function to set image in frontend and send image to backend
    let file = e.target.files[0];
    console.log(file);
    setBackendImage(file); // backend ko toh poora file de denge  , ye isliye banaya kyuki apn ishii ko backend ko bhejenge
    setFrontendImage(URL.createObjectURL(file)); // frontend ko direct file nahi de sakte toh file ka url banayenge then pass karenge
  };

  const handleProfile = async (e) => {
    // it is for sending file to backend
    e.preventDefault();
    setSaving(true);

    try {
      let formData = new FormData();
      formData.append("name", name);
      if (backendImage) {
        formData.append("image", backendImage);
      }

      let result = await axios.put(`${serverUrl}/api/user/profile`, formData, {
        //now backend se jo data aaya usko store pe bhejna he , uske liye use karenge dispatch ka
        withCredentials: true,
      });
      setSaving(false);
      console.log(result.data);

      dispatch(setUserData({ ...result.data }));
      // 30 Mar , backend se url aaya then apn frontend me yaha img set kr rhe he , mtlab jese hii profile set hogii apn navigate ho jayenge home pe ,
      //  then jb again wapas aayenge tb upper likha hua he if user ki img he toh woh set kr do warna dp show kr do
      // dispatch(setUserData(result.data)); // store pe user ka data save ho gya
      navigate("/");
    } catch (error) {
      console.log(error);
      setSaving(false);
    }
  };

  // bg-[#00ABE4]

  return (
    <div className="w-full h-[100vh] bg-[#FFFFE3] flex flex-col justify-center items-center overflow-hidden  gap-12">
      <div
        onClick={() => {
          navigate("/");
        }}
        className=" fixed top-[20px] left-[15px]"
      >
        <IoIosArrowRoundBack className=" w-[35px]  h-[35px] text-slate-800 cursor-pointer " />
      </div>
      <div className=" w-[200px] h-[200px] bg-[#FFFFE3] rounded-full border-4 border-[#6D8196] shadow-gray-400 shadow-lg relative overflow-hidden   flex justify-center items-center">
        <img
          src={frontendImage}
          alt=""
          className="h-[100%]"
          onClick={() => {
            image.current.click(); //ye run hote hii file picker open kr dega , but tb hii karega jb input type file ho , is current me poora input ele ki details hoti he
          }}
        />
        <div className="w-[35px] h-[35px]  bg-[#6D8196] absolute bottom-4 right-4 rounded-full  ">
          <BsCamera className="w-[23px] h-[23px] absolute bottom-2  right-2  text-black " />
        </div>
      </div>
      {/* <div className="w-[35px] h-[35px]  bg-[#358da8]  bottom-0 right-4 rounded-full  ">
        <BsCamera className="w-[23px] h-[23px] absolute bottom-2  right-2  text-black " />
      </div> */}

      {
        <form
          className="flex flex-col gap-5 items-center"
          onSubmit={handleProfile}
        >
          <input
            type="file"
            accept="image/*"
            ref={image}
            hidden
            // onChange={(e) => {
            //   handleImage(e);
            // }}

            onChange={handleImage} // iska or upper wale ka same meaning he

            // value={frontendImage}
          />
          <input
            type="text"
            placeholder="Enter Youe Name"
            onChange={(e) => {
              return setName(e.target.value);
            }} // name set kr rhe
            value={name}
            className="w-[350px] h-[50px]  border-2 border-[#6D8196] outline-none rounded-lg bg-[#FFFFE3] px-[20px] py-[10px] shadow-gray-400 shadow-lg  "
          />
          <input
            type="text"
            placeholder="Username"
            className="w-[350px] h-[50px]  border-2 border-[#6D8196] outline-none rounded-lg bg-[#FFFFE3] px-[20px] py-[10px] shadow-gray-400 shadow-lg text-gray-500  "
            value={userData ? userData.userName : ""} // userData input krwa rhe he , ye standard syntax he  , value={userData?.userName} this is short syntax ,store se krwa rhe he
          />
          <input
            type="text"
            placeholder="Email"
            className="w-[350px] h-[50px]  border-2 border-[#6D8196] outline-none rounded-lg bg-[#FFFFE3] px-[20px] py-[10px] shadow-gray-400 shadow-lg  text-gray-500"
            value={userData ? userData.email : ""} // user email input krwa rhe he , store se
          />
          <button
            type="submit"
            className="px-[20px] py-[10px] bg-[#6D8196] rounded-2xl shadow-gray-400 shadow-lg text-black font-semibold hover:shadow-inner w-[150px]  "
            // className=" text-balance font-medium border-2 border-[#358da8] rounded-lg px-4 py-1 text-wrap "
            disabled={saving}
            // onClick={() => {
            //   return navigate("/");
            // }}
          >
            {saving ? "Saving" : "Save Profile"}
          </button>
        </form>
      }
    </div>
  );
}
export default Profile;
