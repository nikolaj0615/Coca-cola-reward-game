import api from "../../../../services/api.ts";


export const getUsersApi= (page:number=1, limit:number= 10)=>
    api.get(`/users?page=${page}&limit=${limit}`);

export const createUserApi = (data:{name:string, email:string, role:string; password: string })=> {
    api.post ('users', data)
}

export const updateUserApi = (id: string, data: Partial<{ email: string; name:string; role: string; isBlocked: boolean }>) =>
    api.patch(`/users/${id}`, data);

export const deleteUserApi = (id: string) =>
    api.delete(`/users/${id}`);

export const resetMfa =( id :string)=>{
    api.post (`/users/${id}/reset-mfa`)
    
}