import {CanActivate, ExecutionContext, ForbiddenException, Injectable} from "@nestjs/common";
import {Reflector} from "@nestjs/core";
import {Observable} from "rxjs";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean  {
        const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
            context.getHandler(),
            context.getClass()
        ]);
        // console.log('requiredRoles:', requiredRoles);

        if (!requiredRoles) return true;

        const {user} = context.switchToHttp().getRequest();
        // console.log('user:', user);

        if(!requiredRoles.includes(user.role)){
            throw new ForbiddenException('Nemate ovlašćenja za ovu akciju.')
        }
        return true
    }
}