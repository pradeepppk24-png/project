import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Attendance as AttendanceRecord } from '../models/attendance';

@Injectable({
  providedIn: 'root',
})
export class Attendance {

   private http = inject(HttpClient);

  loadAttendance(): Observable<AttendanceRecord[]> {
     return this.http.get<AttendanceRecord[]>('http://localhost:3000/attendance');
  }

}
