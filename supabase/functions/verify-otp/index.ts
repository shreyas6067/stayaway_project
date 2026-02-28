import { corsHeaders } from '../_shared/cors.ts'
import { supabaseAdmin } from '../_shared/supabaseAdmin.ts'

function normalizePhone(value: string): string {
  return value.trim().replace(/[^\d+]/g, '')
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  try {
    const body = await request.json()
    const phone = normalizePhone(body?.phone ?? '')
    const otp = String(body?.otp ?? '').trim()

    if (!phone || !otp) {
      return new Response(JSON.stringify({ error: 'Phone and OTP are required.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { data: otpRecord, error: otpError } = await supabaseAdmin
      .from('stayaway_otp')
      .select('id, phone, otp, expires_at, is_used')
      .eq('phone', phone)
      .eq('otp', otp)
      .eq('is_used', false)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (otpError) {
      throw otpError
    }

    if (!otpRecord) {
      return new Response(JSON.stringify({ error: 'Invalid OTP.' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const hasExpired = new Date(otpRecord.expires_at).getTime() < Date.now()
    if (hasExpired) {
      return new Response(JSON.stringify({ error: 'OTP expired.' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { error: markUsedError } = await supabaseAdmin
      .from('stayaway_otp')
      .update({ is_used: true })
      .eq('id', otpRecord.id)

    if (markUsedError) {
      throw markUsedError
    }

    const { data: existingUser, error: userFetchError } = await supabaseAdmin
      .from('stayaway_users')
      .select('*')
      .eq('phone', phone)
      .maybeSingle()

    if (userFetchError) {
      throw userFetchError
    }

    let user = existingUser

    if (!user) {
      const { data: createdUser, error: createUserError } = await supabaseAdmin
        .from('stayaway_users')
        .insert({
          phone,
          role: 'user',
          trust_score: 0,
        })
        .select('*')
        .single()

      if (createUserError) {
        throw createUserError
      }

      user = createdUser
    }

    return new Response(JSON.stringify({ success: true, user }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error'
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
