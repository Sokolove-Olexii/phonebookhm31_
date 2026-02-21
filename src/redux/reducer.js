import { createReducer } from "@reduxjs/toolkit";
import { addContact, setFilter, deleteContact } from "./actions";

const initialState = [{ id: "0", name: "123", number: "131" }];

export const contactsReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addContact, (state, action) => {
      state.push(action.payload);
    })
    .addCase(deleteContact, (state, action) => {
      return state.filter((contact) => contact.id !== action.payload);
    });
});

const filterInitialState = "";

export const filterReducer = createReducer(filterInitialState, (builder) => {
  builder.addCase(setFilter, (state, action) => {
    return action.payload;
  });
});
