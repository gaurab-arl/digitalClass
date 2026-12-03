export type FacultyLoad = { id: string; faculty: string; subject: string; sections: string[]; weeklyHours: number; targetHours: number; confirmed: boolean }
export type CoverageItem = { id: string; course: string; section: string; topicsDone: number; topicsTotal: number; signOff: 'Needed' | 'Approved' }
export type AttendanceConcern = { id: string; section: string; course: string; studentsBelowThreshold: number; attendanceRate: number; owner: string }
export type TimetableClash = { id: string; slot: string; room: string; sections: string[]; issue: string }
export type Circular = { id: string; title: string; audience: string; date: string; status: 'Draft' | 'Published' }
