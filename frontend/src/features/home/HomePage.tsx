import { useAuth } from '@/features/auth/AuthProvider'
import AdminHome from './AdminHome'
import HodHome from './HodHome'
import ParentHome from './ParentHome'
import StudentHome from './StudentHome'
import TeacherHome from './TeacherHome'

const homes = { student: StudentHome, teacher: TeacherHome, hod: HodHome, parent: ParentHome, admin: AdminHome }

export default function HomePage() {
  const Home = homes[useAuth().user!.role]
  return <Home />
}
