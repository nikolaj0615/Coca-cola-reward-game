import api from "../../../../services/api.ts";

export const getClientsApi = (page:number=1, limit:number= 10) =>
    api.get(`/clients?page=${page}&limit=${limit}`);

export const getClientByIdApi= (id:string) =>
    api.get(`/clients/${id}`,)
