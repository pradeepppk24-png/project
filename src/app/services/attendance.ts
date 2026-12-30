import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AttendanceRecord } from '../models/attendance';
import { CollectionStore } from './collection-store';

@Injectable({ providedIn: 'root' })
export class AttendanceService extends CollectionStore<AttendanceRecord> {
  constructor() {
    super(inject(HttpClient), 'attendance');
  }

  getAttendance() {
    return this.records$;
  }

  loadAttendance() {
    return this.load();
  }

  addAttendance(record: AttendanceRecord) {
    return this.create(record);
  }

  updateAttendance(id: string, changes: Partial<AttendanceRecord>) {
    return this.update(id, changes);
  }

  deleteAttendance(id: string) {
    return this.delete(id);
  }
}
