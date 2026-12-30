export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: 'Present' | 'Absent' | 'Leave' | 'Late' | 'Work From Home' | string;
  checkIn: string | null;
  checkOut: string | null;
  workHours: number;
}
