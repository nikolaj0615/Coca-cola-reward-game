export interface SafeUser {
    id: string;
    name: string | null;
    email: string;
    role: string;
    onboardingStep: string;
    isPasswordChanged: boolean;
    isMfaEnabled: boolean;
    isBlocked: boolean;
    createdAt: Date;
    updatedAt: Date;
    lastLoginAt: Date | null;
    lastLoginIp: string | null;
}