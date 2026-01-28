import api from "./axios";

export const createTicket = (data) => api.post("/tickets", data);
export const getMyTickets = () => api.get("/tickets/me");
export const getAllTickets = () => api.get("/tickets");
