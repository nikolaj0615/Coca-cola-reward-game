import api from "../../../../services/api.ts";

export const getGiftsApi = () => api.get('/gifts');
