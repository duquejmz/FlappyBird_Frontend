import { Observable } from 'rxjs';

export interface IUseCase<TRequest = void, TResponse = void> {
  execute(request?: TRequest): Observable<TResponse>;
}
