import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export class CollectionStore<T extends { id: string }> {
  private readonly records = new BehaviorSubject<T[]>([]);
  readonly records$ = this.records.asObservable();

  protected constructor(
    private readonly http: HttpClient,
    private readonly resource: string,
  ) {}

  get snapshot(): T[] {
    return this.records.value;
  }

  load(): Observable<T[]> {
    return this.http.get<T[]>(`http://localhost:3000/${this.resource}`).pipe(
      tap((records) => this.records.next(records)),
    );
  }

  create(record: T): Observable<T> {
    return this.http.post<T>(`http://localhost:3000/${this.resource}`, record).pipe(
      tap((created) => this.records.next([...this.records.value, created])),
    );
  }

  update(id: string, changes: Partial<T>): Observable<T> {
    return this.http.patch<T>(`http://localhost:3000/${this.resource}/${id}`, changes).pipe(
      tap((updated) =>
        this.records.next(this.records.value.map((record) => record.id === id ? updated : record)),
      ),
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`http://localhost:3000/${this.resource}/${id}`).pipe(
      tap(() => this.records.next(this.records.value.filter((record) => record.id !== id))),
    );
  }
}
