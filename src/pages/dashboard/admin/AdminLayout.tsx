import { Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="admin-workspace-container">
      <Outlet />
    </div>
  )
}
