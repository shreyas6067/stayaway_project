import { useState } from 'react'

function normalizePhone(value) {
  return value.replace(/[^\d+]/g, '')
}

export default function PhoneInput({ onSubmit, loading, error }) {
  const [phone, setPhone] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedPhone = normalizePhone(phone.trim())
    onSubmit(normalizedPhone)
  }

  return (
    <form className="fade-slide" onSubmit={handleSubmit}>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-violet-300/80">WhatsApp OTP Login</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">Sign in with phone</h2>
        <p className="mt-2 text-sm text-violet-100/75">Enter your WhatsApp number in international format (example: +919876543210).</p>
      </div>

      <label htmlFor="phone" className="mt-6 block text-sm font-medium text-violet-100">
        Phone number
      </label>
      <input
        id="phone"
        type="tel"
        inputMode="tel"
        required
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        placeholder="+91XXXXXXXXXX"
        className="mt-2 w-full rounded-xl border border-violet-300/20 bg-black/35 px-4 py-3 text-sm text-white placeholder:text-violet-200/40 focus:border-violet-300/70 focus:outline-none focus:ring-2 focus:ring-violet-500/60"
      />

      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Sending OTP...' : 'Send OTP'}
      </button>
    </form>
  )
}
