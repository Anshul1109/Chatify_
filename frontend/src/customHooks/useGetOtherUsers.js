import axios from "axios";
import { serverUrl } from "../main";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setOtherUsers, setUserData } from "../redux/userSlice";

const useGetOtherUsers = () => {
  //   let [fetchUser, setFetchUser] = useState(null);
  let { user } = useSelector((store) => {
    return store.user;
  });
  let dispatch = useDispatch();

  useEffect(() => {
    let fetchUser = async () => {
      try {
        let result = await axios.get(`${serverUrl}/api/user/others`, {
          withCredentials: true,
        });
        // console.log(result.data);
        dispatch(setOtherUsers(result.data));
      } catch (error) {
        console.log(` This is userFatching error ${error}`);
      }
    };
    fetchUser();
  }, [user]);
};

export default useGetOtherUsers;
