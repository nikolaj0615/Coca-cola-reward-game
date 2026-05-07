import api from "../../../services/api.ts";

export const loginApi = (email: string, password: string) =>
    api.post('/auth/login', { email, password });

export const changePasswordApi = (newPassword: string) =>
    api.post('/auth/change-password', { newPassword });

export const setupMfaApi = () =>
    api.post('/auth/setup-mfa');

export const verifyMfaApi = (token: string) =>
    api.post('/auth/verify-mfa', { token });

export const verifyMfaCodeApi = (token: string) =>
    api.post('/auth/verify-mfa-code', { token });