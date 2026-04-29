import React, { useRef, useState } from "react";
import dp from "../assets/dp.png";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { RiEmojiStickerLine } from "react-icons/ri"; // emoji icon
import { FaImages } from "react-icons/fa6"; // image icon
import { BsFillSendFill } from "react-icons/bs"; // send icon
import EmojiPicker from "emoji-picker-react"; // emojis
import SenderMessage from "./SenderMessage";
import ReceiverMessage from "./ReceiverMessage";
import axios from "axios";
import { serverUrl } from "../main";
import { setMessages } from "../redux/messageSlice";
import { useEffect } from "react";
import { Socket } from "socket.io-client";

function MessageArea() {
  let { selectedUser, userData, socket } = useSelector((store) => store.user);
  let { messages } = useSelector((store) => store.message); // messages la rhe he

  let dispatch = useDispatch();
  let [input, setInput] = useState("");

  // apna wala bug solve kr rha

  // useEffect(() => {
  //   const fetchMessages = async () => {
  //     try {
  //       const res = await axios.get(
  //         `${serverUrl}/api/message/get/${selectedUser._id}`,
  //         { withCredentials: true },
  //       );

  //       dispatch(setMessages(res.data || []));
  //       setBackendImage(null);
  //       setFrontendImg(null);
  //       setInput("");
  //     } catch (err) {
  //       console.log(err);
  //     }
  //   };

  //   if (selectedUser) {
  //     fetchMessages();
  //   }
  // }, [selectedUser]);

  let image = useRef();
  // ye img naam ka obj bn gya , jb ye click hoga tb jaha ye img as a ref de hogi kisi
  //  input me , toh jese hii click hoga toh is
  //  obj ke saath us inp ki saari details link ho jayegi , .current me

  let [frontendImg, setFrontendImg] = useState(null); // to set frontend img
  let [backendImg, setBackendImage] = useState(null); // to set backend img

  let [showPicker, setShowPicker] = useState(false); // it is for emoji picker

  //emoji handle karega
  const handlemoji = (emojiData) => {
    // emoji click hone ke baad handle karne ke liye he
    // jb state update karte he toh return use karne ki need nahi hoti he
    setInput((preInput) => preInput + emojiData.emoji);
    setShowPicker(false); // jese hii emoji select hogi emoji wala box hatt jayega
  };

  // img handle karega
  // isko apn onChange me rakhte he and jese hii change aata he input
  // me apn input ko track karte he , e.target.files ke through
  // files ? kyu because input ka type file hoga ..
  const handleImg = (e) => {
    let file = e.target.files[0];
    // console.log(file);
    setBackendImage(file);
    setFrontendImg(URL.createObjectURL(file));
  };

  // messages send karega backend ko receiver ko
  // jo hamara selected user hoga wahi receiver hoga , means selected use ki id matlab receiver ki id

  const handleSendMessage = async (e) => {
    e.preventDefault();
    // if input ki valuse 0 ho and img null ho tb kuch mt kro return ho jao
    if (input.length == 0 && backendImg == null) {
      return;
    }
    try {
      // yaha pe apn msg , img backend ko send kr rhe he
      let formData = new FormData(); // yaha apn formData ke through data bhejenge
      formData.append("message", input);
      if (backendImg) {
        // if agr backend img he toh send kro warna nahi
        formData.append("image", backendImg);
      }
      // yaha pe apn backend se mes , img le rhe he
      let result = await axios.post(
        `${serverUrl}/api/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true },
      );
      console.log(result.data);
      dispatch(setMessages([...messages, result.data])); // setmessages ke ander jo purane message jo he
      //  woh toh rhe upper se current ke msg add ho jaye
      setBackendImage(null);
      setFrontendImg(null);
      setInput("");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    socket.on("newMessage", (mess) => {
      dispatch(setMessages([...messages, mess]));
    });

    return () => socket.off("newMessage"); // ab is event ka kuch mt suno
  }, [messages, setMessages]);

  return (
    // main div
    // h full tha
    <div
      className={
        // isko curly braces me isliye rkha taaki apn js bhii add kr sake and jb selectesuser he toh sm devices ke liye side baar hide kr ke mess area rkh sake
        `lg:w-[70%] flex flex-col relative w-full lg:block  h-[100dvh] bg-[#FFFFE3] border-l-2 border-gray-300 ${!selectedUser ? "hidden" : "block"} `
      }
    >
      {/* {selectedUser && (
        <div className="bg-[#358da8]  w-full h-[90px] rounded-b-[10px] shadow-lg shadow-gray-400 flex  items-center gap-[20px] ">
          <div
            onClick={() => {
              return dispatch(setSelectedUser(null));
            }}
            className=" top-[20px] left-[15px]"
          >
            <IoIosArrowRoundBack className=" w-[35px]  h-[35px] text-white cursor-pointer " />
          </div>

          <div className=" w-[50px] h-[50px] bg-white rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-500 shadow-lg cursor-pointer">
            <img className="h-[100%]" src={selectedUser?.image || dp} alt="" />
          </div>
          <h1 className=" font-semibold text-[18px] text-white">
            {selectedUser?.name || "User"}
          </h1>
        </div>
      )} */}
      {/* <div className="bg-[#358da8]  w-full h-[90px] rounded-b-[10px] shadow-lg shadow-gray-400 flex  items-center gap-[20px] ">
        <div className=" top-[20px] left-[15px]">
          <IoIosArrowRoundBack className=" w-[35px]  h-[35px] text-white cursor-pointer " />
        </div>

        <div className=" w-[50px] h-[50px] bg-white rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-500 shadow-lg cursor-pointer">
          <img className="h-[100%]" src={selectedUser?.image || dp} alt="" />
        </div>
        <h1 className=" font-semibold text-[18px] text-white">
          {selectedUser?.name || "User"}
        </h1>
      </div> */}
      {!selectedUser && (
        <div className="w-full h-full flex justify-center flex-col items-center  ">
          <h1 className="text-[50px]  font-bold  text-slate-700 ">
            Welcome To CHATIFY
          </h1>
          <span className=" text-[30px] font-semibold text-slate-700">
            {" "}
            Chat Friendly !
          </span>
        </div>
      )}
      {/* // message area  */}
      {/* selectedUser ho tabhii dikhe warna naah dikhe  */}
      {selectedUser && (
        // h full tha
        <div className=" w-full h-[100dvh]">
          {/* upper sec wala div  */}
          <div className="bg-[#6D8196] fixed z-[150] w-full h-[90px] rounded-b-[10px] shadow-lg shadow-gray-400 flex  items-center gap-[20px] ">
            <div
              onClick={() => {
                return dispatch(setSelectedUser(null));
              }}
              className=" top-[20px] left-[15px]"
            >
              <IoIosArrowRoundBack className=" w-[35px]  h-[35px] text-white cursor-pointer " />
            </div>

            <div className=" w-[50px] h-[50px] bg-[#FFFFE3] rounded-full border-4 border-white  flex justify-center items-center overflow-hidden shadow-gray-500 shadow-lg cursor-pointer">
              <img
                className="h-[100%]"
                src={selectedUser?.image || dp}
                alt=""
              />
            </div>
            <h1 className=" font-semibold text-[18px] text-white">
              {selectedUser?.name || "User"}
            </h1>
          </div>

          {/* msg area wala div */}
          {/*  div ko h full dia h e */}
          <div className=" w-full h-full pt-[90px] overflow-y-auto flex-col ">
            {" "}
            {/* yaha h 100 vh tha , err ke karan flex 1 kia  */}
            {/*<div
              className=" bg-red-700 right-[10%] lg:w-[150px] w-[100px] lg:h-[150px] h-[100px] lg:bottom-[250px] bottom-[170px]"
              // className="flex justify-end items-end w-[150px] h-[150px]"
            >
              {/* // message box me img show hogii woh img */}
            {frontendImg && (
              <img
                src={frontendImg}
                alt=""
                className="w-fit h-fit rounded-lg shadow-lg"
              /> // yaha fit isliye diya taaki img lambi img bhii achi dikhe
            )}
            {/*</div>
            {/* message wala div jiske ander msg rahenge   */}
            {/* ishi me emoji bhii aayega  */}
            {/* h-[78vh]  ye tha nicche wale div me  */}
            <div className="w-full flex flex-col pt-[20px] px-[10px] overflow-y-auto pb-[90px] gap-[20px]">
              {/* <div className="w-full h-">
              {/* sender side ke msg show honge  */}
              {/* <SenderMessage /> */}
              {/* </div> */}
              {showPicker && (
                <div className=" absolute bottom-[120px] left-[20px] z-[160]">
                  {/* isko apn ne div me isliye rakha he taaki width bagera control */}
                  {/* kar sake , position control kar sake */}
                  <EmojiPicker
                    width={200}
                    height={300}
                    className=" shadow-lg z-[100]"
                    onEmojiClick={handlemoji}
                  />
                </div>
              )}

              {/* // yaha msg map ho rhe he */}

              {messages &&
                messages
                  .filter(
                    // bhut important he ye , jese iske bina tony ke send kre messages sabko
                    //  dikh rhe the but after this jiske messages he usko hii dikhenge
                    (msg) =>
                      msg.sender === selectedUser?._id ||
                      msg.receiver === selectedUser?._id,
                  )
                  .map((msg) => {
                    return msg.sender == userData._id ? (
                      <SenderMessage image={msg.image} message={msg.message} /> // yaha apn props ke through data pass karenge
                    ) : (
                      <ReceiverMessage
                        image={msg.image}
                        message={msg.message}
                      />
                    );
                  })}

              {/* <SenderMessage />
            <ReceiverMessage />
            <SenderMessage /> */}
            </div>
            {/* // message box me img show hogii woh img */}
            {/* <img src={frontendImg} alt="" /> */}
            {/* fixed bottom-[20px] ye lga tha nivvhe wale div me  */}
            {/* message wala div jiske ander msg rahenge   */}
            {/* ishi me emoji bhii aayega  */}
            {/* h-[78vh]  ye tha nicche wale div me  */}
            {/* <div className="w-full flex-1 flex flex-col py-[50px] px-[10px] overflow-auto gap-[20px]"> */}
            {/* <div className="w-full h-">
              {/* sender side ke msg show honge  */}
            {/* <SenderMessage /> */}
            {/* </div> */}
            {/* {showPicker && ( */}
            {/* // <div className=" absolute bottom-[120px] left-[20px]"> */}
            {/* isko apn ne div me isliye rakha he taaki width bagera control */}
            {/* kar sake , position control kar sake */}
            {/* <EmojiPicker */}
            {/* width={200}
                  height={300}
                  className=" shadow-lg z-[100]"
                  onEmojiClick={handlemoji} */}
            {/* /> */}
            {/* </div> */}
            {/* )} */}
            {/* // yaha msg map ho rhe he */}
            {/* {messages &&
              messages
                .filter( */}
            {/* // bhut important he ye , jese iske bina tony ke send kre messages sabko
                  //  dikh rhe the but after this jiske messages he usko hii dikhenge
                  (msg) =>
                    msg.sender === selectedUser?._id ||
                    msg.receiver === selectedUser?._id, */}
            {/* ) */}
            {/* .map((msg) => { */}
            {/* return msg.sender == userData._id ? (
                    <SenderMessage image={msg.image} message={msg.message} /> // yaha apn props ke through data pass karenge
                  ) : (
                    <ReceiverMessage image={msg.image} message={msg.message} />
                  );
                })} */}
            {/* <SenderMessage />
            <ReceiverMessage />
            <SenderMessage /> */}
            {/* </div> */}
            {/* jijjjijjijj 
            <div
              // className="  bg-[#FFFFFF] w-full lg:w-[70%] fixed sm:bottom-0 bottom-0 h-[65px] flex justify-center items-center z-[100]"
              // className="bg-[#FFFFFF] fixed bottom-0 left-0 right-0 h-[65px] flex justify-center items-center z-[100]"
            >
              {/*  message box me img show hogii woh img */}
            {/* <img src={frontendImg} alt="" /> 
              <form
                // form he input ke liye
              //   className=" w-[85%] lg:w-[70%] h-[60px] rounded-full bg-[#00ABE4] shadow-lg shadow-gray-400 flex gap-[20px] items-center px-[15px] z-[100]"
              //   onSubmit={handleSendMessage}
              // >
              //   <div
                  //  yaha picker banaya he ,isme jo showPicker ki current state he uska ulta ho jayega click hote hi
                //   onClick={() => {
                //     return setShowPicker((prev) => {
                //       return (prev = !prev);
                //     });
                //   }}
                // >
                //   <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
                // </div>
                // <input
                //   placeholder="Message"
                //   type="text"
                //   name=""
                //   id=""
                //   className="w-full h-full outline-none border-none px-[5px] bg-transparent text-white placeholder-white "
                //   onChange={(e) => {
                //     return setInput(e.target.value);
                //   }}
                //   value={input}
                // />
                // <div
                //   onClick={() => {
                //     return image.current.click();
                //   }}
                // >
                //   <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
                  {/* ye input file pick krne wala box open karwayega */}
            {/* <input
                    type="file"
                    accept="image/*"
                    ref={image}
                    className=" "
                    hidden
                    onChange={handleImg}
                  />
                </div> */}
            {/* jb input ki length 0 se jada ho tabhii send wali button show warna
              naah ho */}
            {/* {(input.length > 0 || backendImg != null) && (
                  <button>
                    <BsFillSendFill className="w-[25px] h-[25px] text-white cursor-pointer" />
                  </button>
                )}
              </form>
            </div>  */}
            {/* hihihihih */}
          </div>

          {/* niche wala mess input area  */}
          <div
            className="  bg-[#FFFFE3] w-full lg:w-[70%] fixed sm:bottom-0 bottom-0 h-[65px] flex justify-center items-center z-[100]"
            // className="bg-[#FFFFFF] fixed bottom-0 left-0 right-0 h-[65px] flex justify-center items-center z-[100]"
          >
            {/*  message box me img show hogii woh img */}

            {/* <img src={frontendImg} alt="" /> */}
            <form
              // form he input ke liye
              className=" w-[85%] lg:w-[70%] h-[60px] rounded-full bg-[#6D8196] shadow-lg shadow-gray-400 flex gap-[20px] items-center px-[15px] z-[100]"
              onSubmit={handleSendMessage}
            >
              <div
                //  yaha picker banaya he ,isme jo showPicker ki current state he uska ulta ho jayega click hote hi
                onClick={() => {
                  return setShowPicker((prev) => {
                    return (prev = !prev);
                  });
                }}
              >
                <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
              </div>
              <input
                placeholder="Message"
                type="text"
                name=""
                id=""
                className="w-full h-full outline-none border-none px-[5px] bg-transparent text-white placeholder-white "
                onChange={(e) => {
                  return setInput(e.target.value);
                }}
                value={input}
              />
              <div
                onClick={() => {
                  return image.current.click();
                }}
              >
                <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
                {/* ye input file pick krne wala box open karwayega */}
                <input
                  type="file"
                  accept="image/*"
                  ref={image}
                  className=" "
                  hidden
                  onChange={handleImg}
                />
              </div>

              {/* jb input ki length 0 se jada ho tabhii send wali button show warna
              naah ho */}
              {(input.length > 0 || backendImg != null) && (
                <button>
                  <BsFillSendFill className="w-[25px] h-[25px] text-white cursor-pointer" />
                </button>
              )}
            </form>
          </div>

          {/* khtn  */}
        </div>
      )}
      {/*

         // div ko h full dia h e
        // <div className=" w-full h-full flex flex-col ">
          // {" "}
          // {/* yaha h 100 vh tha , err ke karan flex 1 kia  
           <div 
            // className=" absolute right-[10%] lg:w-[150px] w-[100px] lg:h-[150px] h-[100px] lg:bottom-[250px] bottom-[170px]"
            // className="flex justify-end items-end w-[150px] h-[150px]"
          >
          */}
      {/* // message box me img show hogii woh img 
             {frontendImg && (
            //   <img
            //     src={frontendImg}
            //     alt=""
            //     className="w-fit h-fit rounded-lg shadow-lg"
            //   /> // yaha fit isliye diya taaki img lambi img bhii achi dikhe
            // )}
          // </div>
          // {/* message wala div jiske ander msg rahenge   */}
      {/* ishi me emoji bhii aayega  */}{" "}
      {/* h-[78vh]  ye tha nicche wale div me  
          // <div className="w-full flex-1 flex flex-col pt-[20px] px-[10px] overflow-y-auto pb-[90px] gap-[20px]">
            // {/* {/* <div className="w-full h-">
              // {/* sender side ke msg show honge  
            // {/* <SenderMessage />
            // {/* </div> */}
      {/* {showPicker && (
              // <div className=" absolute bottom-[120px] left-[20px]">
                // {/* isko apn ne div me isliye rakha he taaki width bagera control 
                // kar sake , position control kar sake */}
      {/* <EmojiPicker
                  // width={200}
                  // height={300} */}{" "}
      {/* className=" shadow-lg z-[100]"
                  // onEmojiClick={handlemoji} */}
      {/* /> */}
      {/* </div> */}
      {/* )} */}
      {/* // yaha msg map ho rhe he */}
      {/* {messages &&
               messages
                 .filter( 
                   bhut important he ye , jese iske bina tony ke send kre messages sabko
                    dikh rhe the but after this jiske messages he usko hii dikhenge
                   {/* (msg) =>
                     msg.sender === selectedUser?._id ||
                     msg.receiver === selectedUser?._id,
                )
                .map((msg) => {
                  return msg.sender == userData._id ? (
                     <SenderMessage image={msg.image} message={msg.message} /> // yaha apn props ke through data pass karenge
                  ) : (
                   <ReceiverMessage image={msg.image} message={msg.message} />
                   ); */}{" "}
      {/* <SenderMessage />
            // <ReceiverMessage />
            // <SenderMessage /> */}
      {/* </div> */}
      {/*  message box me img show hogii woh img */}
      {/* <img src={frontendImg} alt="" /> */}
      {/* fixed bottom-[20px] ye lga tha nivvhe wale div me  */}
      {/* nicche wala msg bar  */}
      {/* ojihihh */}
      {/* iske beech tha msg search bar */}
      {/* jijijijhihihi */}
      {/* message wala div jiske ander msg rahenge   */}
      {/* ishi me emoji bhii aayega  */}
      {/* h-[78vh]  ye tha nicche wale div me  */}
      {/* <div className="w-full flex-1 flex flex-col py-[50px] px-[10px] overflow-auto gap-[20px]"> */}
      {/* <div className="w-full h-">
              {/* sender side ke msg show honge  */}
      {/* <SenderMessage /> */}
      {/* </div> */}
      {/* {showPicker && ( */}
      {/* // <div className=" absolute bottom-[120px] left-[20px]"> */}
      {/* isko apn ne div me isliye rakha he taaki width bagera control */}
      {/* kar sake , position control kar sake */}
      {/* <EmojiPicker */}
      {/* width={200}
                  height={300}
                  className=" shadow-lg z-[100]"
                  onEmojiClick={handlemoji} */}
      {/* /> */}
      {/* </div> */}
      {/* )} */}
      {/* // yaha msg map ho rhe he */}
      {/* {messages &&
              messages
                .filter( */}
      {/* // bhut important he ye , jese iske bina tony ke send kre messages sabko
                  //  dikh rhe the but after this jiske messages he usko hii dikhenge
                  (msg) =>
                    msg.sender === selectedUser?._id ||
                    msg.receiver === selectedUser?._id, */}
      {/* ) */}
      {/* .map((msg) => { */}
      {/* return msg.sender == userData._id ? (
                    <SenderMessage image={msg.image} message={msg.message} /> // yaha apn props ke through data pass karenge
                  ) : (
                    <ReceiverMessage image={msg.image} message={msg.message} />
                  );
                })} */}
      {/* <SenderMessage />
            <ReceiverMessage />
            <SenderMessage /> */}
      {/* </div> */}
      {/* </div> */}
      {/* )} */}
      {/* binn selected use bhii dikh rha ye wala  */}
      {/* <div className="w-full lg:w-[70%] h-[80px] fixed bottom-[20px] flex justify-center items-center">
        <form className=" w-[95%] max-w-[70%] h-[60px] rounded-full bg-[#358da8] shadow-lg shadow-gray-400 flex gap-[20px] items-center px-[15px] ">
          <div>
            <RiEmojiStickerLine className="w-[25px] h-[25px] text-white cursor-pointer" />
          </div>
          <input
            type="text"
            name=""
            id=""
            className="w-full h-full outline-none border-none px-[5px] bg-transparent "
          />
          <div>
            <FaImages className="w-[25px] h-[25px] text-white cursor-pointer" />
          </div>
          <div>
            <BsFillSendFill className="w-[25px] h-[25px] text-white cursor-pointer" />
          </div>
        </form>
      </div> */}
    </div>
  );
}

export default MessageArea;
