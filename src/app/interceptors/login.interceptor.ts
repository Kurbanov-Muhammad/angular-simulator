import { HttpErrorResponse, HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { IAppConfig } from '../interfaces/IAppConfig';
import { APP_CONFIG } from '../config/app-config.token';

export const loginInterceptor: HttpInterceptorFn = (req, next) => {
  const appConfig: IAppConfig = inject(APP_CONFIG);
  if (!appConfig.enableLogs) {
    return next(req);
  }
  const startTime: number = performance.now();
  return next(req).pipe(
    tap({
      next: (event: HttpEvent<unknown>) => {
        if (event instanceof HttpResponse) {
          const  duration: number = Math.round(performance.now() - startTime);
          console.log(`${ req.method } ${ req.url } ${ event.status } ${ duration }ms`);
        }
      },
      error: (error: HttpErrorResponse) => {
        const duration: number = Math.round(performance.now() - startTime);
        console.error(`${ req.method } ${ req.url } ${ error.status } ${ duration }ms`);
      },
    }),
  );
};
