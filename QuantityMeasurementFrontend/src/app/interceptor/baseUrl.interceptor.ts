import { HttpInterceptorFn } from '@angular/common/http';
import { enviornment } from '../../enviornment/enviornment';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {

  if (req.url.startsWith('/api')) {
    const apiReq = req.clone({
      url: `${enviornment.apiUrl}${req.url.replace('/api', '')}`
    });
    return next(apiReq);
  }
  return next(req);
};