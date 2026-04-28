import { createSlice } from "@reduxjs/toolkit";

const messageSlice = createSlice({
  name: "user",
  initialState: {
    messages: [],
  },
  reducers: {
    setMessages: (state, action) => {
      //state = initialState , mtlab internally state point kr rha he initialState ko
      state.messages = action.payload; //
    },
  },
});

export default messageSlice.reducer;
export const { setMessages } = messageSlice.actions; // .action automatically bnta he ,reducer banata he
