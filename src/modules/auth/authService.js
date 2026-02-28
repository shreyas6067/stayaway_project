import { createClient } from '@supabase/supabase-js'

const STORAGE_KEY = 'stayaway:user'
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

function getFunctionError(error, fallbackMessage) {
  if (!error) return fallbackMessage
  if (typeof error.message === 'string' && error.message.length > 0) return error.message
  return fallbackMessage
}

export async function sendOtp(phone) {
  const { data, error } = await supabase.functions.invoke('send-otp', {
    body: { phone },
  })

  if (error) {
    throw new Error(getFunctionError(error, 'Failed to send OTP.'))
  }

  return data
}

export async function verifyOtp(phone, otp) {
  const { data, error } = await supabase.functions.invoke('verify-otp', {
    body: { phone, otp },
  })

  if (error) {
    throw new Error(getFunctionError(error, 'Failed to verify OTP.'))
  }

  if (!data?.user) {
    throw new Error('User payload missing from verification response.')
  }

  return data.user
}

export function persistUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export function getStoredUser() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function clearStoredUser() {
  localStorage.removeItem(STORAGE_KEY)
}
