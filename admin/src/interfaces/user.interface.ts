export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    isMfaEnabled: boolean;
    isBlocked: boolean;
    lastLoginAt: string | null;
    lastLoginIp: string | null;
    onboardingStep: string;
}
