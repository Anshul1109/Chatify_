// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import dp from "../assets/dp.png";
// import { IoIosSearch } from "react-icons/io";
// import { RxCross2 } from "react-icons/rx";
// import { RiLogoutCircleLine } from "react-icons/ri"; // logout ke liye
// import axios from "axios";
// import { serverUrl } from "../main";
// import {
//   setOtherUsers,
//   setSearchData,
//   setSelectedUser,
//   setUserData,
// } from "../redux/userSlice";
// import { useNavigate } from "react-router-dom";

// function SideBar() {
//   let { userData, otherUsers, selectedUser, onlineUsers, searchData } =
//     useSelector((store) => store.user);
//   let [searchActive, setSearchActive] = useState(false);
//   let dispatch = useDispatch();
//   let navigate = useNavigate();

//   let [input, setInput] = useState(""); // searbar wala input , isse handle karenge

//   const handleLogout = async () => {
//     try {
//       let result = await axios.get(`${serverUrl}/api/auth/logout`, {
//         withCredentials: true,
//       });

//       dispatch(setUserData(null));
//       dispatch(setOtherUsers(null));
//       navigate("/login");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleSearch = async () => {
//     try {
//       let searchResult = await axios.get(
//         `${serverUrl}/api/user/search?query=${input}`,
//         {
//           withCredentials: true,
//         },
//       );
//       dispatch(setSearchData(searchResult.data)); // yaha apn se backend se data lekr store pe daal dia
//       // setInput(""); // jb input ka kaam khtn ho gya toh usko empty kr dia
//       console.log(searchResult);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // (#00ABE4)
//   // bg-[#358da8]
//   // jb jb input changr hoga handlesearch chalega
//   useEffect(() => {
//     if (input) {
//       handleSearch();
//     }
//   }, [input]);

//   return (
//     // isko curly braces me isliye rkha taaki apn js bhii add kr sake and jb selectedsuser he toh sm devices ke liye side baar hide kr ke mess area rkh sake

//     <div
//       className={` lg:w-[30%] w-full h-full relative bg-[#FFFFE3] ${!selectedUser ? "block" : "hidden"} lg:block  overflow-hidden `}
//     >
//       {/* // logOut  */}
//       <div
//         className="w-[60px]  flex justify-center items-center cursor-pointer fixed bottom-[20px]"
//         onClick={handleLogout}
//       >
//         <RiLogoutCircleLine className=" w-[40px] h-[40px] text-gray-950  bg-[#6D8196] rounded-full shadow-lg shadow-gray-800 p-3" />
//       </div>

//       {/* search bar wala data ke liye div  */}
//       {input.length > 0 && (
//         <div className="flex w-full h-[600px] mt-[10px] bg-[#FFFFE3] overflow-y-auto flex-col gap-[10px]  pt-[20px] absolute top-[250px] z-[150] rounded-t-2xl">
//           {searchData?.map((user) => (
//             <div
//               onClick={() => {
//                 dispatch(setSelectedUser(user));
//                 setInput("");
//                 setSearchActive(false);
//               }}
//               className=" w-[95%] px-[20px] h-[70px] bg-[#FFFFE3] flex justify-start items-center gap-[20px] rounded-md cursor-pointer hover:bg-[#6D8196] border-b-2 border-gray-500"
//             >
//               <div className="relative">
//                 <div className=" w-[50px] h-[50px] bg-[#FFFFE3] rounded-full overflow-hidden  flex justify-center items-center">
//                   <img className="h-[100%] " src={user.image || dp} alt="" />
//                 </div>
//                 {onlineUsers?.includes(user._id) && (
//                   <div>
//                     <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  "></span>
//                   </div>
//                 )}
//                 {/* <div>
//                 <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
//               </div> */}
//               </div>
//               <h1 className=" font-semibold text-[18px] text-gray-800">
//                 {user.name || user.userName}
//               </h1>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* // poora side baar he  */}
//       <div className=" w-full h-[300px] bg-[#6D8196]  rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-[20px]">
//         <div>
//           <h1 className="text-yellow-300 font-semibold text-3xl ">Chatly</h1>
//         </div>

//         {/* img + username  */}

//         <div className=" w-full flex justify-between items-center  ">
//           <h1 className=" text-gray-800 font-bold text-[20px]">
//             Hii , {userData.name || "user"}
//           </h1>

//           {/* profile img  */}

//           <div
//             onClick={() => {
//               return navigate("/profile");
//             }}
//             className=" w-[85px] h-[85px] bg-[#FFFFE3] rounded-full border-4 border-[#FFFFE3]  flex justify-center items-center overflow-hidden shadow-gray-900 shadow-lg cursor-pointer"
//           >
//             <img className="h-[100%]" src={userData.image || dp} alt="" />
//           </div>
//         </div>

//         {/* search wala  */}
//         <div className=" w-full flex flex-row overflow-y-auto py-[30px] px-[5px]">
//           {!searchActive && (
//             <div
//               onClick={() => {
//                 setSearchActive(true);
//               }}
//               className=" w-[45px] h-[45px] bg-[#FFFFE3] rounded-full border-4 border-[#FFFFE3]  flex justify-center items-center overflow-hidden shadow-gray-800 shadow-md "
//             >
//               <IoIosSearch className="   w-[20px] h-[20px] cursor-pointer " />
//             </div>
//           )}

//           {searchActive && (
//             <form className="w-full h-[40px] relative bg-[#FFFFE3] flex justify-center items-center shadow-gray-800 shadow-lg gap-[20px] mt-[15px] rounded-full overflow-hidden">
//               <IoIosSearch className="w-[20px] h-[20px] ml-[10px] cursor-pointer " />
//               <input
//                 type="text"
//                 placeholder="Search User.."
//                 className="outline-none border-0 w-full text-[15px] bg-[#FFFFE3]"
//                 onChange={(e) => setInput(e.target.value)}
//                 value={input}
//               />

//               <RxCross2
//                 className="w-[20px] h-[20px] mr-[10px] cursor-pointer "
//                 onClick={() => {
//                   setSearchActive(false);
//                 }}
//               />
//             </form>
//           )}
//           {/*  otherusera profile show ho jayegi */}
//           {/* jb search active hoag tb other profiles show nahi hoga */}

//           {!searchActive &&
//             otherUsers?.slice(0).map(
//               (user) =>
//                 // onlineusers ke ander online users ( mtlab id and socket id store he ) store he toh apn dekhene ki other users me se konsa user onn je
//                 onlineUsers?.includes(user._id) && (
//                   <div
//                     className="relative"
//                     onClick={() => {
//                       return dispatch(setSelectedUser(user));
//                     }}
//                   >
//                     <div className=" w-[50px] h-[50px] bg-[#FFFFE3] rounded-full overflow-hidden shadow-gray-800 shadow-md ml-[10px] flex justify-center  items-center cursor-pointer">
//                       <img
//                         className="h-[100%] "
//                         src={user.image || dp}
//                         alt=""
//                       />
//                     </div>

//                     <div>
//                       <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
//                     </div>
//                   </div>
//                 ),
//             )}

//           {/* phle search active ho rha tha tb other profiles bhii dikh rhi thi  */}

//           {/* {otherUsers?.slice(0, 3).map((user) => (
//             <div className=" w-[50px] h-[50px] bg-white rounded-full overflow-hidden shadow-gray-900 shadow-lg ml-[10px]">
//               <img className="h-[100%] " src={user.image || dp} alt="" />
//             </div>
//           // ))} */}
//         </div>
//       </div>
//       {/* nicche wale other users */}
//       {/* {input?. && (<div> </div>)} */}

//       {
//         // searchData &&
//         //   searchData?.map((user) => {
//         //     <div className="mt-[20px] w-full h-[50%] bg-red-500  flex flex-col gap-[20px] items-center">
//         //       {" "}
//         //       {user}
//         //     </div>;
//         //   })
//         // <div
//         //   onClick={setSearchData("")}
//         //   className="mt-[20px] w-full h-[50%]  overflow-auto flex flex-col gap-[20px] items-center bg-red-300"
//         // ></div>
//       }

//       <div className=" mt-[20px] w-full h-[50%] bg-[#FFFFE3] overflow-auto flex flex-col gap-[20px] items-center">
//         {otherUsers?.map((user) => (
//           <div
//             onClick={() => {
//               return dispatch(setSelectedUser(user));
//             }}
//             className=" w-[95%] bg-[#FFFFE3] flex justify-start items-center rounded-full gap-[20px] shadow-lg shadow-gray-500 cursor-pointer hover:bg-[#6D8196]"
//           >
//             <div className="relative">
//               <div className=" w-[50px] h-[50px] bg-[#FFFFE3] rounded-full overflow-hidden  flex justify-center shadow-md shadow-gray-500">
//                 <img className="h-[100%] " src={user.image || dp} alt="" />
//               </div>
//               {onlineUsers?.includes(user._id) && (
//                 <div>
//                   <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
//                 </div>
//               )}
//               {/* <div>
//                 <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
//               </div> */}
//             </div>
//             <h1 className=" font-semibold text-[18px] text-gray-800">
//               {user.name || user.userName}
//             </h1>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default SideBar;

// // {
// //   otherUsers?.slice(0, 3).map((user) => (
// //     <div className=" w-[90%] h-[50px] bg-white rounded-full overflow-hidden shadow-gray-900 shadow-lg ml-[10px]">
// //       <img className="h-[100%] " src={user.image || dp} alt="" />
// //     </div>
// //   ));
// // }

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dp from "../assets/dp.png";
import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { RiLogoutCircleLine } from "react-icons/ri"; // logout ke liye
import axios from "axios";
import { serverUrl } from "../main";
import {
  setOtherUsers,
  setSearchData,
  setSelectedUser,
  setUserData,
} from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function SideBar() {
  let { userData, otherUsers, selectedUser, onlineUsers, searchData } =
    useSelector((store) => store.user);
  let [searchActive, setSearchActive] = useState(false);
  let dispatch = useDispatch();
  let navigate = useNavigate();

  let [input, setInput] = useState(""); // searbar wala input , isse handle karenge

  const handleLogout = async () => {
    try {
      let result = await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });

      dispatch(setUserData(null));
      dispatch(setOtherUsers(null));
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async () => {
    try {
      let searchResult = await axios.get(
        `${serverUrl}/api/user/search?query=${input}`,
        {
          withCredentials: true,
        },
      );
      dispatch(setSearchData(searchResult.data)); // yaha apn se backend se data lekr store pe daal dia
      // setInput(""); // jb input ka kaam khtn ho gya toh usko empty kr dia
      console.log(searchResult);
    } catch (error) {
      console.log(error);
    }
  };

  // (#00ABE4)
  // bg-[#358da8]
  // jb jb input changr hoga handlesearch chalega
  useEffect(() => {
    if (input) {
      handleSearch();
    }
  }, [input]);

  return (
    // isko curly braces me isliye rkha taaki apn js bhii add kr sake and jb selectedsuser he toh sm devices ke liye side baar hide kr ke mess area rkh sake

    <div
      className={` lg:w-[30%] w-full h-full relative bg-[#FFFFFF] ${!selectedUser ? "block" : "hidden"} lg:block  overflow-hidden `}
    >
      {/* // logOut  */}
      <div
        className="w-[60px]  flex justify-center items-center cursor-pointer fixed bottom-[20px]"
        onClick={handleLogout}
      >
        <RiLogoutCircleLine className=" w-[40px] h-[40px] text-gray-950  bg-[#00ABE4] rounded-full shadow-lg shadow-gray-800 p-3" />
      </div>

      {/* search bar wala data ke liye div  */}
      {input.length > 0 && (
        <div className="flex w-full h-[600px] mt-[10px] bg-[#FFFFFF] overflow-y-auto flex-col gap-[10px]  pt-[20px] absolute top-[250px] z-[150] rounded-t-2xl">
          {searchData?.map((user) => (
            <div
              onClick={() => {
                dispatch(setSelectedUser(user));
                setInput("");
                setSearchActive(false);
              }}
              className=" w-[95%] px-[20px] h-[70px] bg-[#FFFFFF] flex justify-start items-center gap-[20px] rounded-md cursor-pointer hover:bg-[#00ABE4] border-b-2 border-gray-500"
            >
              <div className="relative">
                <div className=" w-[50px] h-[50px] bg-[#FFFFFF] rounded-full overflow-hidden  flex justify-center items-center">
                  <img className="h-[100%] " src={user.image || dp} alt="" />
                </div>
                {onlineUsers?.includes(user._id) && (
                  <div>
                    <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  "></span>
                  </div>
                )}
                {/* <div>
                <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
              </div> */}
              </div>
              <h1 className=" font-semibold text-[18px] text-gray-800">
                {user.name || user.userName}
              </h1>
            </div>
          ))}
        </div>
      )}

      {/* // poora side baar he  */}
      <div className=" w-full h-[300px] bg-[#00ABE4]  rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-[20px]">
        <div>
          <h1 className="text-yellow-300 font-semibold text-3xl ">Chatify</h1>
        </div>

        {/* img + username  */}

        <div className=" w-full flex justify-between items-center  ">
          <h1 className=" text-gray-800 font-bold text-[20px]">
            Hii , {userData.name || "user"}
          </h1>

          {/* profile img  */}

          <div
            onClick={() => {
              return navigate("/profile");
            }}
            className=" w-[85px] h-[85px] bg-[#FFFFFF] rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-900 shadow-lg cursor-pointer"
          >
            <img className="h-[100%]" src={userData.image || dp} alt="" />
          </div>
        </div>

        {/* search wala  */}
        <div className=" w-full flex flex-row overflow-y-auto py-[30px] px-[5px]">
          {!searchActive && (
            <div
              onClick={() => {
                setSearchActive(true);
              }}
              className=" w-[45px] h-[45px] bg-[#FFFFFF] rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-800 shadow-md "
            >
              <IoIosSearch className="   w-[20px] h-[20px] cursor-pointer " />
            </div>
          )}

          {searchActive && (
            <form className="w-full h-[40px] relative bg-[#FFFFFF] flex justify-center items-center shadow-gray-800 shadow-lg gap-[20px] mt-[15px] rounded-full overflow-hidden">
              <IoIosSearch className="w-[20px] h-[20px] ml-[10px] cursor-pointer " />
              <input
                type="text"
                placeholder="Search User.."
                className="outline-none border-0 w-full text-[15px]"
                onChange={(e) => setInput(e.target.value)}
                value={input}
              />

              <RxCross2
                className="w-[20px] h-[20px] mr-[10px] cursor-pointer"
                onClick={() => {
                  setSearchActive(false);
                }}
              />
            </form>
          )}
          {/*  otherusera profile show ho jayegi */}
          {/* jb search active hoag tb other profiles show nahi hoga */}

          {!searchActive &&
            otherUsers?.slice(0).map(
              (user) =>
                // onlineusers ke ander online users ( mtlab id and socket id store he ) store he toh apn dekhene ki other users me se konsa user onn je
                onlineUsers?.includes(user._id) && (
                  <div
                    className="relative"
                    onClick={() => {
                      return dispatch(setSelectedUser(user));
                    }}
                  >
                    <div className=" w-[50px] h-[50px] bg-[#FFFFFF] rounded-full overflow-hidden shadow-gray-800 shadow-md ml-[10px] flex justify-center  items-center cursor-pointer">
                      <img
                        className="h-[100%] "
                        src={user.image || dp}
                        alt=""
                      />
                    </div>

                    <div>
                      <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
                    </div>
                  </div>
                ),
            )}

          {/* phle search active ho rha tha tb other profiles bhii dikh rhi thi  */}

          {/* {otherUsers?.slice(0, 3).map((user) => (
            <div className=" w-[50px] h-[50px] bg-white rounded-full overflow-hidden shadow-gray-900 shadow-lg ml-[10px]">
              <img className="h-[100%] " src={user.image || dp} alt="" />
            </div>
          // ))} */}
        </div>
      </div>
      {/* nicche wale other users */}
      {/* {input?. && (<div> </div>)} */}

      {
        // searchData &&
        //   searchData?.map((user) => {
        //     <div className="mt-[20px] w-full h-[50%] bg-red-500  flex flex-col gap-[20px] items-center">
        //       {" "}
        //       {user}
        //     </div>;
        //   })
        // <div
        //   onClick={setSearchData("")}
        //   className="mt-[20px] w-full h-[50%]  overflow-auto flex flex-col gap-[20px] items-center bg-red-300"
        // ></div>
      }

      <div className=" mt-[20px] w-full h-[50%]  overflow-auto flex flex-col gap-[20px] items-center">
        {otherUsers?.map((user) => (
          <div
            onClick={() => {
              return dispatch(setSelectedUser(user));
            }}
            className=" w-[95%] bg-[#FFFFFF] flex justify-start items-center rounded-full gap-[20px] shadow-lg shadow-gray-500 cursor-pointer hover:bg-[#00ABE4]"
          >
            <div className="relative">
              <div className=" w-[50px] h-[50px] bg-[#FFFFFF] rounded-full overflow-hidden  flex justify-center shadow-md shadow-gray-500">
                <img className="h-[100%] " src={user.image || dp} alt="" />
              </div>
              {onlineUsers?.includes(user._id) && (
                <div>
                  <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
                </div>
              )}
              {/* <div>
                <span className="w-[12px] h-[12px] bg-[#3aff20] rounded-xl absolute right-1 top-9 bottom-[6px]  shadow-gray-900 shadow-md"></span>
              </div> */}
            </div>
            <h1 className=" font-semibold text-[18px] text-gray-800">
              {user.name || user.userName}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SideBar;

// {
//   otherUsers?.slice(0, 3).map((user) => (
//     <div className=" w-[90%] h-[50px] bg-white rounded-full overflow-hidden shadow-gray-900 shadow-lg ml-[10px]">
//       <img className="h-[100%] " src={user.image || dp} alt="" />
//     </div>
//   ));
// }
