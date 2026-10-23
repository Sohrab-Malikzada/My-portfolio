import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { z } from 'npm:zod@3'

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'
const RECIPIENT = 'sohrabmalikzada2003@gmail.com'

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().max(150).optional().default(''),
  message: z.string().trim().min(10).max(2000),
})

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const parsed = Body.safeParse(await req.json().catch(() => ({})))
    if (!parsed.success) return json({ error: 'Invalid input', details: parsed.error.flatten().fieldErrors }, 400)
    const { name, email, subject, message } = parsed.data

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    if (!LOVABLE_API_KEY || !RESEND_API_KEY) return json({ error: 'Email service is not configured' }, 500)

    // Backup copy
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    const { error: dbError } = await admin.from('contact_messages').insert({
      name, email, message: subject ? `[${subject}] ${message}` : message,
    })
    if (dbError) console.error('DB insert failed:', dbError.message)

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px">
        <h2>New portfolio message</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        ${subject ? `<p><strong>Subject:</strong> ${esc(subject)}</p>` : ''}
        <hr/>
        <p style="white-space:pre-wrap">${esc(message)}</p>
      </div>`

    const res = await fetch(`${GATEWAY_URL}/emails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        'X-Connection-Api-Key': RESEND_API_KEY,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [RECIPIENT],
        reply_to: email,
        subject: `Portfolio: ${subject || `Message from ${name}`}`.slice(0, 200),
        html,
        text: `Name: ${name}\nEmail: ${email}\n${subject ? `Subject: ${subject}\n` : ''}\n${message}`,
      }),
    })
    const resBody = await res.text()
    if (!res.ok) {
      console.error(`Resend failed [${res.status}]: ${resBody}`)
      return json({ error: 'Email delivery failed', status: res.status, details: resBody }, 502)
    }
    return json({ success: true })
  } catch (e) {
    console.error(e)
    return json({ error: 'Unexpected server error' }, 500)
  }
})
