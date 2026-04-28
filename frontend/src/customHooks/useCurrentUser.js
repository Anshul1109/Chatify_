import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice";

//useCurrentUser is custom created hook
const useCurrentUser = () => {
  let dispatch = useDispatch();
  let { userData } = useSelector((store) => {
    return store.user;
  });
  useEffect(() => {
    const fetchUser = async () => {
      try {
        let result = await axios.get(`${serverUrl}/api/user/current`, {
          withCredentials: true,
        });
        dispatch(setUserData(result.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []); // dispatch likhne bola hee chatgpt aage dekhte he koii problem aata he toh.
};

export default useCurrentUser;
