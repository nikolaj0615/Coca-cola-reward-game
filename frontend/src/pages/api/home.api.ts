import api from "../../services/api.ts";

export const validateCodeApi = (code: string) =>
    api.get(`/codes/validate/${code}`);

export const registerClientApi = (data: {
    fullName: string;
    phone: string;
    documentNumber: string;
    city: string;
    address: string;
    postalCode: string;
    code: string;
    termsAcceptedAt: Date;
    dataConfirmedAt: Date;
}) => api.post('/clients', data);