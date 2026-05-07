import {jwtDecode} from "jwt-decode";
import {Navigate} from "react-router-dom";
import type {JwtPayload, RoleRouteProps} from "../interfaces/JwtPayload.interface.ts";


export default function RoleRoute({ children, allowedRoles }: RoleRouteProps) {
    const token = localStorage.getItem('token');
    const decoded = token ? jwtDecode<JwtPayload>(token) : null;
    const role = decoded?.role;

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/admin" replace />;
    }

    return <>{children}</>;
}