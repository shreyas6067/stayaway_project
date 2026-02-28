import { useState } from 'react'

export default function OtpVerification({ phone, onVerify, onResend, loading, error }) {
  const [otp, setOtp] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onVerify(otp.trim())
  }

  return (
    <form className="fade-slide" onSubmit={handleSubmit}>
      <p className="text-xs uppercase tracking-[0.2em] text-violet-300/80">OTP Verification</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">Enter verification code</h2>
      <p className="mt-2 text-sm text-violet-100/75">
        We sent a WhatsApp OTP to <span className="font-medium text-violet-200">{phone}</span>
      </p>

      <label htmlFor="otp" className="mt-6 block text-sm font-medium text-violet-100">
        OTP code
      </label>
      <input
        id="otp"
        type="text"
        inputMode="numeric"
        maxLength={6}
        minLength={4}
        required
        value={otp}
        onChange={(event) => setOtp(event.target.value.replace(/[^0-9]/g, ''))}
        placeholder="6 digit code"
        className="mt-2 w-full rounded-xl border border-violet-300/20 bg-black/35 px-4 py-3 text-sm tracking-[0.3em] text-white placeholder:tracking-normal placeholder:text-violet-200/40 focus:border-violet-300/70 focus:outline-none focus:ring-2 focus:ring-violet-500/60"
      />

      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Verifying...' : 'Verify OTP'}
      </button>

      <button
        type="button"
        disabled={loading}
        onClick={onResend}
        className="mt-3 w-full rounded-xl border border-violet-400/40 px-4 py-3 text-sm font-medium text-violet-200 transition hover:bg-violet-500/10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Resend OTP
      </button>
    </form>
  )
}
