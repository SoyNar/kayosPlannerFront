import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../../services/auth.service";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";

export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

export const authInterceptor : HttpInterceptorFn = (req, next) => {
    if(req.context.get(SKIP_AUTH)){
        return next(req);
    }

    const authService = inject(AuthService);
    const router = inject(Router);

    const token = authService.getToken();

    const authReq = token ? req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`
        }
    }): req

    return next(authReq).pipe(catchError((error: HttpErrorResponse) => {
        if(error.status === 401){
            authService.logout();
            router.navigate(['/auth/login'])
        }
        return throwError(() => error);
    }))

}