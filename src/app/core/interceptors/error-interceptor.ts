import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(`%c[HTTP Request Out]: ${req.url}`, 'color: #0076d6; font-weight: bold;');

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ocurrió un error inesperado en la aplicación.';

      if (error.status === 0) {
        errorMessage = 'No hay conexión con el servidor. Revisa tu internet.';
      } else if (error.status >= 400 && error.status < 500) {
        errorMessage = `Error del cliente (${error.status}): Recurso no encontrado o petición inválida.`;
      } else if (error.status >= 500) {
        errorMessage = `Error del servidor (${error.status}): El backend está experimentando fallas.`;
      }

      // Aquí podrías inyectar un servicio de notificaciones (ej. Toastr, MatSnackBar)
      alert(`🚨 Mensaje Global de Error:\n${errorMessage}`);

      return throwError(() => new Error(errorMessage));
    })
  );
};