import { useState } from 'react'
import { INITIAL_COLLEGE_SETTINGS, type CollegeSettingsData } from '../../../../data/dashboardData'
import { PageHeader } from '../components'

export default function SettingsSection() {
  const [settings, setSettings] = useState<CollegeSettingsData>(INITIAL_COLLEGE_SETTINGS)
  const [savedBanner, setSavedBanner] = useState(false)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSavedBanner(true)
  }

  return (
    <section className="page-stack">
      <PageHeader title="System Settings" subtitle="Configure college details, academic term dates, grading scale, and security thresholds." />
      <form className="surface-card admin-form-grid" onSubmit={handleSave}>
        <label>
          College name
          <input value={settings.collegeName} onChange={e => setSettings({ ...settings, collegeName: e.target.value })} />
        </label>
        <label>
          Academic year
          <input value={settings.academicYear} onChange={e => setSettings({ ...settings, academicYear: e.target.value })} />
        </label>
        <label>
          Current term
          <input value={settings.currentTerm} onChange={e => setSettings({ ...settings, currentTerm: e.target.value })} />
        </label>
        <label>
          Grading scale
          <input value={settings.gradingScale} onChange={e => setSettings({ ...settings, gradingScale: e.target.value })} />
        </label>
        <label>
          Low attendance threshold (%)
          <input
            type="number"
            value={settings.lowAttendanceThreshold}
            onChange={e => setSettings({ ...settings, lowAttendanceThreshold: Number(e.target.value) })}
          />
        </label>
        <label>
          Session timeout (minutes)
          <input
            type="number"
            value={settings.sessionTimeoutMinutes}
            onChange={e => setSettings({ ...settings, sessionTimeoutMinutes: Number(e.target.value) })}
          />
        </label>
        <div className="admin-form-actions">
          <button type="submit" className="primary-button">Save settings</button>
          {savedBanner && <span className="demo-data-note">Saved to local frontend state.</span>}
        </div>
      </form>
    </section>
  )
}
