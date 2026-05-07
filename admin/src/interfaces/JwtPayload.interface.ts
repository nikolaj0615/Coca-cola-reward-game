export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
}

export interface RoleRouteProps {
    children: React.ReactNode;
    allowedRoles: string[];
}