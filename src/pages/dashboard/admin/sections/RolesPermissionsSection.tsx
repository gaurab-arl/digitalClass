import { useState } from 'react'
import { ROLE_PERMISSIONS, type RolePermissionMatrixItem } from '../../../../data/dashboardData'
import { PageHeader } from '../components'

export default function RolesPermissionsSection() {
  const [matrix, setMatrix] = useState<RolePermissionMatrixItem[]>(ROLE_PERMISSIONS)

  function togglePermission(role: RolePermissionMatrixItem['role'], key: keyof RolePermissionMatrixItem['permissions']) {
    setMatrix(prev =>
      prev.map(row =>
        row.role === role ? { ...row, permissions: { ...row.permissions, [key]: !row.permissions[key] } } : row
      )
    )
  }

  return (
    <section className="page-stack">
      <PageHeader title="Roles & Permissions" subtitle="Configure module-level permissions across Admin, HOD, Teacher, Student, and Parent roles." />
      <div className="surface-card admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Manage People</th>
              <th>Manage Academics</th>
              <th>Manage Finance</th>
              <th>Publish Notices</th>
              <th>System Settings</th>
            </tr>
          </thead>
          <tbody>
            {matrix.map(row => (
              <tr key={row.role}>
                <td><strong>{row.label}</strong></td>
                {(Object.keys(row.permissions) as (keyof RolePermissionMatrixItem['permissions'])[]).map(permKey => (
                  <td key={permKey}>
                    <input
                      type="checkbox"
                      checked={row.permissions[permKey]}
                      onChange={() => togglePermission(row.role, permKey)}
                      aria-label={`${row.label} ${permKey}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
