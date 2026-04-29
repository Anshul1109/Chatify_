import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { serverUrl } from "../main";

import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser, setUserData } from "../redux/userSlice";

function Login() {
  let [show, setShow] = useState(false);

  // let [userName, setUserName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [loading, setLoading] = useState(false);
  let [err, setErr] = useState("");
  let dispatch = useDispatch(); // data send ho rha he store ko
  let { userData } = useSelector((store) => {
    //store se data get ho rha he
    return store.user;
  });

  let navigte = useNavigate();
  // console.log(userData); // store ke ander wala user ka data dikhega

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/login`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );

      // console.log(result);

      dispatch(setUserData(result.data)); // store me data daal dia
      dispatch(setSelectedUser(null)); // dont know kyu kia , 31 3 26 , revision ke time pe samaj lenge
      // navigte("/");
      setEmail("");
      setPassword("");
      setLoading(false);
      setErr("");
    } catch (error) {
      console.log(error);
      setLoading(false);
      setErr(error.response?.data?.message);
    }
  };
  // #00ABE4
  return (
    // <div className="w-full  h-[600px] bg-white rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-10 items-center justify-center">
    //   <div className=" w-full h-[200px] bg-slate-800"></div>
    // </div>

    <div className="w-full h-[100vh] bg-[#FFFFE3] flex items-center justify-center ">
      <div className="w-full max-w-[500px] h-[600px] bg-[#FFFFE3] rounded-lg shadow-gray-400 shadow-lg flex flex-col gap-[30px]  ">
        <div className=" w-full h-[200px] bg-[#6D8196] rounded-b-[30%] shadow-gray-400 shadow-lg flex items-center justify-center ">
          <h1 className=" text-gray-700 font-bold text-[20px] hover:text-yellow-500">
            Login To <span className="text-white">Chatly</span>
          </h1>
        </div>
        <form
          className="w-full flex flex-col gap-[20px] items-center "
          onSubmit={handleLogin}
        >
          <input
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={email}
            type="text"
            placeholder="Email"
            className="w-[90%] h-[50px]  border-2 border-[#6D8196] outline-none rounded-lg bg-[#FFFFE3] px-[20px] py[10px] shadow-gray-200 shadow-lg"
          />

          <div className=" relative w-[90%] h-[50px]  border-2 border-[#6D8196]  rounded-lg bg-[#FFFFE3] shadow-gray-200 shadow-lg  overflow-hidden">
            <input
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              value={password}
              type={show ? "text" : "password"}
              placeholder="Password"
              className="px-[20px] py[10px] w-full bg-[#FFFFE3] h-full outline-none rounded-lg"
            />
            <span
              onClick={() => {
                setShow((prev) => {
                  prev = !prev;
                  return prev;
                });
              }}
              className="absolute top-2.5 text-opacity-90 right-5 text-[14px] font-medium text-[#6D8196] cursor-pointer"
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {err && <p className="text-red-600 font-normal">{err}</p>}

          {/* <input
            type="password"
            placeholder="Password"
            className="w-[90%] h-[50px]  border-2 border-[#358da8] outline-none rounded-lg bg-white px-[20px] py[10px] shadow-gray-200 shadow-lg"
          /> */}

          <button
            className="px-[20px] py-[10px] bg-[#6D8196] rounded-2xl shadow-gray-400 shadow-lg text-gray-700 font-semibold hover:shadow-inner w-[150px]  "
            disabled={loading}
          >
            {loading ? "Loading" : "Login"}
          </button>
          <p className=" text-[14px] ">
            Creating a new account ?
            <span className="text-[#6D8196] font-semibold cursor-pointer">
              <Link to="/signUp"> Signup</Link>
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
