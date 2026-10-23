# Fix Contact form: real email delivery to sohrabmalikzada2003@gmail.com

## Why it doesn't email today
The form only saves the message to the database. No email domain or email service is set up for this project, so nothing is ever sent.

## Approach: Resend (no domain needed for your case)
You don't have a sender domain set up. Resend can send without one from its test sender (`onboarding@resend.dev`) **as long as the recipient is the email you sign up to Resend with**. Since every message goes only to you, this works perfectly:
- Create a free Resend account using **sohrabmalikzada2003@gmail.com**.
- Connect it through the Resend connection card I will show (your key is stored securely on the server, never in the website code).

## Changes (Contact section only, no visual redesign)
1. A secure server function `send-contact-email`:
   - Validates name (1-100), email, optional subject (max 150), message (10-2000).
   - Saves the message to the database (backup).
   - Sends an email to sohrabmalikzada2003@gmail.com with name, email, subject and the full message; **Reply-To = visitor's email**.
   - Returns a real error if Resend fails, so the site never shows false success.
2. Contact form:
   - Calls the server function instead of only saving.
   - Adds an optional "subject" field styled exactly like the existing ones.
   - Button disabled with spinner while sending (no double submits); success toast only after confirmed delivery; clear error toast otherwise; form resets on success.
3. Test: submit a real message from the preview and confirm Resend accepted it (and you check your inbox).

## Remaining step for you
Only: create the Resend account with your Gmail and approve the connection card. Later, if you buy a domain, emails can come from your own address.

## Technical notes
- Edge function via Resend connector gateway (`LOVABLE_API_KEY` + `RESEND_API_KEY` server-side), zod validation, corsHeaders, service-role insert into `contact_messages`; HTML-escape user content in the email body.
- Frontend uses `supabase.functions.invoke` and reads error details.
