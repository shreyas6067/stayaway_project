import { clearStoredUser, getStoredUser } from '../modules/auth/authService'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  const user = getStoredUser()

  const handleLogout = () => {
    clearStoredUser()
    navigate('/', { replace: true })
  }

  return (
    <section className="glass-card fade-slide w-full rounded-3xl p-7 sm:p-8">
      <p className="text-xs uppercase tracking-[0.22em] text-violet-300/80">StayAway Base Project</p>
      <h1 className="mt-4 text-3xl font-semibold leading-tight text-white">Welcome User</h1>
      <p className="mt-3 text-sm text-violet-100/80">
        Signed in as <span className="font-medium text-violet-200">{user?.phone ?? 'Unknown'}</span>
      </p>
      <div className="mt-7 rounded-xl border border-violet-400/20 bg-black/30 p-4">
        <p className="text-sm text-violet-100/75">Module placeholder: dashboard, reports, and future features plug in here.</p>
      </div>
      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 inline-flex rounded-lg border border-violet-400/50 px-4 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-300 hover:bg-violet-500/10"
      >
        Logout
      </button>
    </section>
  )
}
