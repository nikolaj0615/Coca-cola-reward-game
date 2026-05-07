import api from "../../../../services/api.ts";

export const getCodeApi= (page:number=1, limit:number= 10) =>
    api.get(`/codes?page=${page}&limit=${limit}`)

export const validateCodeApi= (id:number) =>
    api.get(`/codes/${id}`)

export const importCodesApi = (giftId: string, codes: string[]) =>
    api.post('/codes/import', { giftId, codes });

