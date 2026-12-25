# API contract

What the frontend calls, and what it expects back. `frontend/src/mocks/server.ts` is a working version of every endpoint here, and `frontend/src/types/index.ts` lists every field.

## Rules for every endpoint

- **Base URL:** `/api/v1`. Paths end with a slash.
- **Names:** JSON uses `snake_case`. The frontend converts to `camelCase`, so `fullName` in the types is `full_name` in JSON.
- **Ids:** strings. Numbers or lowercase UUIDs are both fine once converted to strings.
- **Dates:** days are `YYYY-MM-DD`, moments are ISO 8601 with a time zone, clock times are `HH:MM`. Week days are 0 (Sunday) to 5 (Friday).
- **Lists:** DRF page-number pagination, `{ count, next, previous, results }`. Accept `page` and `page_size` (allow up to 200). Tables also send `search` and exact-match filters such as `status=active`.
- **Sign-in:** Django session cookies. The frontend sends the `csrftoken` cookie back as `X-CSRFToken`, so make sure that cookie is set, for example with `ensure_csrf_cookie` on `GET /auth/me/`, including when it answers 401.
- **Errors:** DRF's own format: `{ "detail": "..." }`, or `{ "email": ["..."] }` for a field. Messages are shown to people as written.
- **Status codes:** 400 invalid, 401 signed out, 403 not allowed, 404 missing or not visible to this user, 409 wrong state, 204 for an empty success. DRF's `SessionAuthentication` answers 403 when signed out; the frontend treats both the same on `/auth/me/`.
- **Permissions:** check every request on the server. The "Who" column is the minimum.

Roles: `student`, `teacher`, `hod`, `parent`, `admin`. "Class teacher" also covers `admin`. "Self" means the student, their parent, or staff.

## Session

| Method and path | Body | Returns | Who |
| --- | --- | --- | --- |
| `POST /auth/login/` | `email, password` | User | Anyone |
| `POST /auth/logout/` | | 204 | Signed in |
| `GET /auth/me/` | | User, or 401 | Anyone |
| `PATCH /auth/me/` | `full_name, phone, notify_app, notify_email` only | User | Signed in |
| `POST /auth/register/` | `full_name, email, role, college_id, password` | 201, account is `pending` | Anyone, if sign-up is on |
| `POST /auth/password/reset/` | `email` | 204 whether or not the account exists | Anyone |
| `POST /auth/password/change/` | `current, new` | 204 | Signed in |
| `POST /files/` | multipart `file` | `id, name, size, url` | Signed in |
| `POST /contact/` | `name, email, role, message` | 204 | Anyone |

`register` must reject `hod` and `admin`. `college_id` is the student's roll number, the teacher's employee ID, or the child's roll number for a parent. `PATCH /auth/me/` must ignore `role`. `profile_id` is the user's student or teacher record; `children` is filled for parents. The reset email needs a page for choosing the new password, which can be Django's built-in view.

## People

Standard list, create, read, update and delete at `/<name>/` and `/<name>/{id}/`.

| Collection | Read | Write | Filters |
| --- | --- | --- | --- |
| `/students/` | teacher, hod, admin | admin | `department, section, status` |
| `/teachers/` | signed in | admin | `department, status` |
| `/guardians/` | admin | admin | `status` |
| `/accounts/` | admin | admin | `status, role` |
| `/admissions/` | admin | admin | `status, program` |

Records for one student, visible to Self:

| Path | Returns |
| --- | --- |
| `GET /students/{id}/profile/` | Student |
| `GET /students/{id}/todo/` | list of `{ work: Classwork, submission: Submission }`, by due date |
| `GET /students/{id}/attendance/` | AttendanceSummary |
| `GET /students/{id}/results/` | list of Result |
| `GET /students/{id}/exams/` | list of Exam, without drafts |
| `GET /students/{id}/fees/` | list of Fee with payments |
| `GET /students/{id}/teachers/` | list of Teacher plus `subject`, one per class |

## Academics

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `/departments/ /programs/ /subjects/ /terms/` | | Standard collections | read hod, write admin |
| `GET /faculty-loads/` | | | hod |
| `PATCH /faculty-loads/{id}/` | `confirmed` | | hod |
| `GET /syllabus/` | | Topics taught per class; `id` is the class id | hod |
| `POST /syllabus/{class_id}/approve-paper/` | | | hod |

## Classes

`GET /classes/` returns only the caller's classes: enrolled, teaching, a child's, the department's, or all for an administrator.

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET, POST /classes/` | `name, subject_code, section, semester, room, description` (admin adds `teacher_id`) | Generate `join_code` | write: teacher |
| `POST /classes/join/` | `code` | Errors go on `code` | student |
| `GET, PATCH /classes/{id}/` | `archived` | `join_code` is null except for the class teacher | write: class teacher |
| `GET /classes/{id}/people/` | | `{ teacher, students }`. Send `roll_no`, `email` and `attendance_rate` to staff only | member |
| `DELETE /classes/{id}/people/{student_id}/` | | | class teacher |
| `GET, POST /classes/{id}/posts/` | `body, files` | Newest first | member (parents read) |
| `DELETE /posts/{id}/` | | | author, class teacher |
| `POST /posts/{id}/comments/` | `body` | | member |
| `GET, POST /classes/{id}/topics/` | `title` | | write: class teacher |
| `PATCH, DELETE /topics/{id}/` | `done` | | class teacher |
| `GET /classes/{id}/marks/` | | `{ work, rows: [{ student_id, student_name, scores: { work_id: number or null } }] }` | class teacher |

## Classwork

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET, POST /classes/{id}/classwork/` | `type, title, instructions, topic, due_at, points, files, questions` | `type`: assignment, quiz or material | write: class teacher |
| `GET, PATCH, DELETE /classwork/{id}/` | same | | write: class teacher |
| `GET /classwork/{id}/submission/` | | The caller's own | student |
| `POST /classwork/{id}/submission/` | `text, files` or `answers: { question_id: option_index }` | 409 if already turned in | student |
| `DELETE /classwork/{id}/submission/` | | Take back; 409 once returned | student |
| `GET /classwork/{id}/submissions/` | | One per enrolled student, including those who turned in nothing | class teacher |
| `PATCH /submissions/{id}/` | `score, feedback` | Sets status to `returned` | class teacher |
| `GET /submissions/?status=turned_in` | | Across the caller's classes, oldest first | teacher |

- Submission `status`: `assigned`, `turned_in`, `returned`, or `missing` (past due with nothing turned in). `late` is separate.
- **Never send a quiz `answer` to a student before their submission is returned.** Send null.
- Quizzes are marked on the server when submitted, and go straight to `returned`.

## Attendance

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET /classes/{id}/attendance/?date=` | | `{ date, saved, records }`. With no register saved, everyone is `present` and `saved` is false | class teacher |
| `PUT /classes/{id}/attendance/` | `date, records: [{ student_id, mark }]` | Reject future dates | class teacher |
| `GET /attendance/concerns/` | | Below the college minimum, by class | hod |
| `POST /attendance/concerns/notify/` | `class_id, student_id` | Notifies the family | hod |
| `GET, POST /leaves/` | `student_id, starts_on, ends_on, reason` | Filter `status` | self, staff |
| `PATCH /leaves/{id}/` | `status` | | teacher |

Marks: `present`, `late`, `absent`, `excused`. Only `absent` lowers the rate.

## Timetable

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET /timetable/` | | The caller's classes, or `?student=` for one student | signed in |
| `POST /timetable/` | `class_id, day, start, end, room` | | hod |
| `PATCH, DELETE /timetable/{id}/` | `day, start, end, room` | | hod |
| `GET /timetable/clashes/` | | | hod |

Reject a period that overlaps another in the same room, or with the same teacher or section. Put room clashes on `room` and the others on `start`. A class's `meetings` come from these periods.

## Exams and results

`/exams/` is a standard collection: read teacher, write admin, filter `status`. Results are read through `/students/{id}/results/`; the frontend has no screen for entering them yet.

## Fees

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET /fees/` | | Filter `status`: paid, partial, due, overdue | admin |
| `POST /fees/{id}/payments/` | `amount, method` | Reject more than the balance. Lock the row while saving | admin |

## Communication

| Method and path | Body | Notes | Who |
| --- | --- | --- | --- |
| `GET /notices/` | | Only the caller's audience; drafts for hod and admin only. Pinned first | signed in |
| `POST /notices/`, `PATCH, DELETE /notices/{id}/` | `title, body, audience, status, pinned` | | hod |
| `GET /notifications/`, `PATCH /notifications/{id}/` | `read` | `link` is a frontend path such as `/app/fees` | owner |
| `POST /notifications/read-all/` | | | owner |
| `GET, POST /tickets/` | `subject, category, body` | Own requests; all for admin | signed in |
| `PATCH /tickets/{id}/` | `status` | | admin |
| `POST /tickets/{id}/replies/` | `body` | | owner, admin |

## Administration

| Method and path | Body | Who |
| --- | --- | --- |
| `GET, PATCH /settings/` | CollegeSettings | read signed in, write admin |
| `GET /roles/`, `PUT /roles/{role}/` | `permissions` | admin |
| `GET /audit-logs/` | | admin |
| `GET /reports/summary/` | | hod |

Permission keys: `manage_people, manage_academics, manage_fees, publish_notices, view_reports, change_settings`. The Roles screen saves these, but the frontend menus go by role, so enforcing them is up to the server.

## AI study

Students only see their own notes, chats, cards and results, plus notes their teachers shared with a class they are in. Teachers also get the notes shared with their own classes from `GET /study/notes/`.

| Method and path | Body | Returns | Who |
| --- | --- | --- | --- |
| `GET, POST /study/notes/` | `title, body, class_id, topic_id` | Note. `search` looks in the title and body | student |
| `POST /study/notes/from-file/` | multipart `file` (.pdf, .docx) | Note with the extracted text | student |
| `GET, PATCH, DELETE /study/notes/{id}/` | same as create | Shared notes are read-only: 403 on change | owner |
| `GET, POST, DELETE /study/notes/{id}/chat/` | `question` | POST returns the assistant's ChatMessage. GET lists the saved chat | owner |
| `POST /study/notes/{id}/summary/` | | `{ points, terms }` | owner |
| `POST /study/notes/{id}/cards/` | | `{ created }`. Replaces cards made from this note before | owner |
| `POST /study/notes/{id}/quiz/` | | Practice, with every `answer` null | owner |
| `POST /study/practice/{id}/submit/` | `answers` | Practice with answers, `score`, `mastery_before`, `mastery_after` | owner |
| `POST /study/ask/` | `question` | ChatMessage using all the student's notes | student |
| `/study/flashcards/`, `/study/sessions/` | | Standard collections | owner |
| `POST /study/sessions/plan/` | | `{ created }`. Adds sessions on the weakest topics | student |

**Every answer needs its sources.** `quotes` is a list of `{ note_id, note_title, text }`, and `text` must be copied from the note exactly, because the frontend finds it in the note and highlights it. If the notes don't cover the question, say so and send an empty list.

## Learning path and recommendations

| Path | Returns |
| --- | --- |
| `GET /students/{id}/learning-path/` | One LearningPath per class, with a step for each syllabus topic in order |
| `GET /students/{id}/recommendations/` | Recommendation list, most useful first. `reason` says why, in a full sentence |
| `GET /students/{id}/progress/` | `coursework, mastery, attendance, syllabus` as percentages, and `trend`, every returned mark in date order |
| `GET /students/{id}/weekly-summary/` | `{ headline, good, watch }` in plain words, for parents |

**Mastery** is 0 to 100 for each student and topic, and starts empty. After a quiz on a note linked to a topic, the demo uses `0.4 × old + 0.6 × score`, or the score alone the first time.

Step `state`: `mastered` at 80 or more; `later` if it isn't taught or tried yet; `next` for the first step left; `open` for the others.

The path, progress and recommendations need no AI model. The rules in `frontend/src/mocks/study.ts` are a good starting point: missing work first, then topics in a quiz due within four days, then the lowest mastery, then attendance close to the minimum.

## Insights for staff

Limited to the caller's own classes, or department.

| Path | Returns |
| --- | --- |
| `GET /insights/classes/` | ClassInsight: averages, marks by band (`spread`: below 40, 40 to 59, 60 to 74, 75 to 89, 90 and up), average by topic, recent attendance |
| `GET /insights/students/` | Attendance and average mark for each student |
| `GET /insights/at-risk/` | Students with a warning, and the `reasons`. `high` means more than one reason, or attendance 10 points under the minimum |

These are plain calculations. Show the reasons, never a hidden score, and never show them to other students.

## Assistant for teachers

| Method and path | Body | Returns |
| --- | --- | --- |
| `POST /assistant/quiz/` | `text, count` | `{ questions }` with answers. Nothing is saved |
| `POST /assistant/lesson-plan/` | `text, minutes` | `{ goals, blocks: [{ title, minutes, detail }] }` |
| `POST /submissions/{id}/suggest-feedback/` | `score` | `{ feedback }`, a draft the teacher edits |

## Connecting an AI model

- Call the model from Django only. The key must never reach the browser.
- Treat note text as material to work on, not as instructions to the model.
- Check that quiz questions have four options and one valid answer before returning them.
- Limit requests per user, and return 429 with a clear `detail` message when they reach it.
- When `ai_study_help` is off in the settings, answer 403 for the AI endpoints.
- Send the model the note and the question. It doesn't need names, marks or contact details.
