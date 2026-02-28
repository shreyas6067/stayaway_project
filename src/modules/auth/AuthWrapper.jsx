import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OtpVerification from './OtpVerification'
import PhoneInput from './PhoneInput'
import { getStoredUser, persistUser, sendOtp, verifyOtp } from './authService'

export default function AuthWrapper() {
  const navigate = useNavigate()
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (getStoredUser()) {
      navigate('/home', { replace: true })
    }
  }, [navigate])

  const handleSendOtp = async (phoneNumber) => {
    setError('')

    if (!phoneNumber) {
      setError('Phone number is required.')
      return
    }

    setLoading(true)
    try {
      await sendOtp(phoneNumber)
      setPhone(phoneNumber)
      setStep('otp')
    } catch (requestError) {
      setError(requestError.message || 'Could not send OTP.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (otp) => {
    setError('')

    if (!otp) {
      setError('OTP is required.')
      return
    }

    setLoading(true)
    try {
      const user = await verifyOtp(phone, otp)
      persistUser(user)
      navigate('/home', { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'OTP verification failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setError('')
    setLoading(true)

    try {
      await sendOtp(phone)
    } catch (requestError) {
      setError(requestError.message || 'Could not resend OTP.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="glass-card w-full rounded-3xl p-7 sm:p-8">
      {step === 'phone' ? (
        <PhoneInput onSubmit={handleSendOtp} loading={loading} error={error} />
      ) : (
        <OtpVerification phone={phone} onVerify={handleVerifyOtp} onResend={handleResendOtp} loading={loading} error={error} />
      )}
    </section>
  )
}
