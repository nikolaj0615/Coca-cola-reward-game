import {SetMetadata} from "@nestjs/common";
import {userRole} from "../../models/users/entities/user.entity";

export const Roles = (...roles:userRole[])=> SetMetadata('roles', roles);