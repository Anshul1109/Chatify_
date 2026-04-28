import axios from "axios";
import { serverUrl } from "../main";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setOtherUsers, setUserData } from "../redux/userSlice";
import { setMessages } from "../redux/messageSlice";

const useGetMessages = () => {
  //   let [fetchUser, setFetchUser] = useState(null);
  let { user, selectedUser } = useSelector((store) => {
    return store.user;
  });
  let dispatch = useDispatch();

  useEffect(() => {
    if (!selectedUser?._id) return; // jb tk koii selected user naah ho api call nahi kro

    let fetchMessages = async () => {
      try {
        let result = await axios.get(
          `${serverUrl}/api/message/get/${selectedUser._id}`,
          {
            withCredentials: true,
          },
        );
        // console.log(result.data);
        dispatch(setMessages(result.data));
      } catch (error) {
        console.log(` This is messageFatching error ${error}`);
      }
    };
    fetchMessages();
  }, [selectedUser, user]); // jb jb chalega jb selected user change ho rha ho
};

export default useGetMessages;
