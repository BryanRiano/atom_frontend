import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { Task } from '../domain/task.model';
import { TASK_GATEWAY } from '../tokens/injection-tokens';

@Injectable({ providedIn: 'root' })
export class TaskFacade {
  private readonly tasks = inject(TASK_GATEWAY);

  list(): Observable<Task[]> {
    return this.tasks.list();
  }

  create(title: string, description: string): Observable<Task> {
    return this.tasks.create(title, description);
  }

  update(
    id: string,
    changes: { title?: string; description?: string; completed?: boolean }
  ): Observable<Task> {
    return this.tasks.update(id, changes);
  }

  delete(id: string): Observable<void> {
    return this.tasks.delete(id);
  }
}
