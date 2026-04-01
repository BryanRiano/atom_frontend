import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { TaskGatewayPort } from '../domain/ports/task-gateway.port';
import type { Task } from '../domain/task.model';

interface TaskDto {
  id: string;
  userId: string;
  title: string;
  description: string;
  createdAt: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskHttpGateway implements TaskGatewayPort {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  list(): Observable<Task[]> {
    return this.http.get<TaskDto[]>(`${this.base}/v1/tasks`).pipe(
      map((rows) =>
        rows.map((r) => ({
          id: r.id,
          userId: r.userId,
          title: r.title,
          description: r.description ?? '',
          createdAt: r.createdAt,
          completed: r.completed,
        }))
      )
    );
  }

  create(title: string, description: string): Observable<Task> {
    return this.http
      .post<TaskDto>(`${this.base}/v1/tasks`, { title, description: description ?? '' })
      .pipe(
        map((r) => ({
          id: r.id,
          userId: r.userId,
          title: r.title,
          description: r.description ?? '',
          createdAt: r.createdAt,
          completed: r.completed,
        }))
      );
  }

  update(
    id: string,
    changes: { title?: string; description?: string; completed?: boolean }
  ): Observable<Task> {
    return this.http.patch<TaskDto>(`${this.base}/v1/tasks/${id}`, changes).pipe(
      map((r) => ({
        id: r.id,
        userId: r.userId,
        title: r.title,
        description: r.description ?? '',
        createdAt: r.createdAt,
        completed: r.completed,
      }))
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/v1/tasks/${id}`).pipe(map(() => undefined));
  }
}
