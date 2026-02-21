import { createSelector } from "@reduxjs/toolkit";
export const getContacts = (state) => state.contacts;

export const getStatusFilter = (state) => state.filters.status;
