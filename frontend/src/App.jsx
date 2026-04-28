import React from "react";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import useCurrentUser from "./customHooks/useCurrentUser";
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import useGetOtherUsers from "./customHooks/useGetOtherUsers";
import { Navigate, useNavigate, Routes, Route } from "react-router-dom";
import { io } from "socket.io-client";
import { useEffect } from "react";
import { setOnlineUsers, setSocket } from "./redux/userSlice";

function App() {
  useCurrentUser(); // if agr hum yaha ye fun call nahi karenge toh hame curr user ka data nahi milega evenif apn login kitne hii baar kar diye honge  // yaha data backend se aa rha he
  useGetOtherUsers();
  let { userData, socket, onlineUsers } = useSelector((state) => {
    // ye redux store se data aa rha he
    return state.user;
  });

  let dispatch = useDispatch();

  useEffect(() => {
    if (userData) {
      const socketio = io("http://localhost:8000", {
        query: {
          userId: userData?._id,
        },
      });
      dispatch(setSocket(socketio)); // apn socketio (ek obj he jo communication ke liye use karenge apn ) ko redux me daal rhe taaki jaha jaha need ho use kar sake , and apn isko useEffect me isliye
      //  daal rahe he taaki baar baat component render me multiple connection naah bne , jb userData chnge ho tabhii tabhii redux me data chnge ho

      socketio.on("getOnlineUsers", (users) => {
        // jo backend se online users aa the he unko apn ne online users redux state me daal dia
        dispatch(setOnlineUsers(users));
      });

      return () => socketio.close();

      // socket.on("hello", (msg) => {
      //   console.log(msg);
      // });
    } else {
      if (socket) {
        socket.close(); // ye isliye kaam karega because humne socketio hii socket me daala he toh
        //  dono obj same hii hue
        dispatch(setSocket(null));
      }
    }
  }, [userData]);

  return (
    <Routes>
      <Route
        path="/login"
        element={!userData ? <Login /> : <Navigate to="/" />}
      />
      <Route
        path="/signUp"
        element={!userData ? <SignUp /> : <Navigate to="/profile" />}
      />
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/profile"
        element={userData ? <Profile /> : <Navigate to="/signUp" />}
      />

      {/* <Route path="/logout" element={<Logout />} /> */}
    </Routes>
  );
}

export default App;
