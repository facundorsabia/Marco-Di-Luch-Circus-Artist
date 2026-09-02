import type { APIRoute } from 'astro';

export const prerender = false; // Runs as Serverless / Edge function on Vercel

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { name, email, company, eventType, message, locale, submittedAt } = data;

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: name, email, and message are mandatory.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email address provided.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Prepare payload for booking inquiry
    const inquiryPayload = {
      recipient: 'marcodiluch@gmail.com',
      senderName: name,
      senderEmail: email,
      company: company || 'Not specified',
      eventType: eventType || 'General Inquiry',
      message: message,
      locale: locale || 'en',
      timestamp: submittedAt || new Date().toISOString(),
    };

    console.log('[BOOKING INQUIRY RECEIVED]:', inquiryPayload);

    // If an external webhook (e.g. Formspree / Resend / Web3Forms) is configured via env variable:
    const webhookUrl = import.meta.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryPayload),
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Inquiry received successfully. Marco will review your request promptly.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error handling contact submission:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error while processing inquiry.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
