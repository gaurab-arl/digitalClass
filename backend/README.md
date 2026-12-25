# DigitalClass backend

Owned by the backend team. Nothing is implemented here yet; these folders are a suggested layout that lines up with the frontend and with `docs/api-contract.md`. Change it freely, as long as the contract holds.

| App | Holds | Contract section |
| --- | --- | --- |
| `config/` | Settings, root URLs, ASGI and WSGI | |
| `apps/accounts` | User (custom model with `role`), sign-in, sign-up approval, roles, activity log | Session, Administration |
| `apps/people` | Student, Teacher, Guardian | People |
| `apps/academics` | Department, Program, Subject, Term, faculty load, exam paper approval | Academics |
| `apps/classroom` | Class, enrolment, posts, classwork, submissions, syllabus topics, timetable | Classes, Classwork, Timetable |
| `apps/attendance` | Registers, warnings, leave | Attendance |
| `apps/assessment` | Exam, Result | Exams and results |
| `apps/finance` | Fee, Payment | Fees |
| `apps/communication` | Notices, notifications, help requests, contact form | Communication |
| `apps/study` | Notes, chats, practice quizzes, mastery, flashcards, planner, teacher's assistant, insights | AI study, Learning path, Insights, Assistant |

Admissions can live in `people` or in an app of its own.

Start with `accounts`, then `people` and `classroom`: the frontend needs `GET /auth/me/` before anything else will load. Set the custom user model before the first migration, because changing it later is painful.
