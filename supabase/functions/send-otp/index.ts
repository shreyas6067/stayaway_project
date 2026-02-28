import { corsHeaders } from '../_shared/cors.ts'
import { supabaseAdmin } from '../_shared/supabaseAdmin.ts'

function normalizePhone(value: string): string {
  return value.trim().replace(/[^\d+]/g, '')
}

function createOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

async function sendWhatsappTemplate(phone: string, otp: string) {
  const phoneNumberId = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID')
  const accessToken = Deno.env.get('WHATSAPP_ACCESS_TOKEN')
  const templateName = Deno.env.get('WHATSAPP_TEMPLATE_NAME')
  const templateLanguage = Deno.env.get('WHATSAPP_TEMPLATE_LANGUAGE')

  if (!phoneNumberId || !accessToken || !templateName || !templateLanguage) {
    throw new Error('Missing WhatsApp Cloud API environment variables.')
  }

  const endpoint = `https://graph.facebook.com/v23.0/${phoneNumberId}/messages`
  const payload = {
    messaging_product: 'whatsapp',
    to: phone,
    type: 'template',
    template: {
      name: templateName,
      language: { code: templateLanguage },
      components: [
        {
          type: 'body',
          parameters: [{ type: 'text', text: otp }],
        },
      ],
    },
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const responseText = await response.text()
    throw new Error(`WhatsApp API error: ${response.status} ${responseText}`)
  }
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

    if (!phone) {
      return new Response(JSON.stringify({ error: 'Phone is required.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const otp = createOtp()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString()

    await supabaseAdmin
      .from('stayaway_otp')
      .update({ is_used: true })
      .eq('phone', phone)
      .eq('is_used', false)

    const { error: insertError } = await supabaseAdmin.from('stayaway_otp').insert({
      phone,
      otp,
      expires_at: expiresAt,
      is_used: false,
    })

    if (insertError) {
      throw insertError
    }

    await sendWhatsappTemplate(phone, otp)

    return new Response(JSON.stringify({ success: true, expires_in_minutes: 10 }), {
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
