import { Observable } from 'rxjs';
import type { Task } from '../task.model';

export interface TaskGatewayPort {
  list(): Observable<Task[]>;
  create(title: string, description: string): Observable<Task>;
  update(
    id: string,
    changes: { title?: string; description?: string; completed?: boolean }
  ): Observable<Task>;
  delete(id: string): Observable<void>;
}
