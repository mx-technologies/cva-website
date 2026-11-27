import { NextResponse } from 'next/server';

interface JswApplicationPayload {
  fullLegalName: string;
  preferredName?: string;
  dateOfBirth?: string;
  email: string;
  whatsapp: string;
  countryCity: string;
  highestQualification?: string;
  currentOccupation?: string;
  organisation?: string;
  pathway: string;
  howHeard?: string;
  agreeWhatsApp?: boolean;
  agreeMarketing?: boolean;
  letterOfIntentName?: string | null;
  introVideoName?: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as JswApplicationPayload;
    const fullLegalName = body.fullLegalName?.trim() || '';
    const preferredName = body.preferredName?.trim() || '';
    const email = body.email?.trim().toLowerCase() || '';
    const whatsapp = body.whatsapp?.trim() || '';
    const countryCity = body.countryCity?.trim() || '';
    const pathway = body.pathway?.trim() || '';

    if (!fullLegalName || !email || !whatsapp || !countryCity || !pathway) {
      return NextResponse.json(
        { error: 'Missing required application fields.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.NEXT_BREVO_API_KEY || '';
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Brevo API key is not configured on the server.' },
        { status: 500 }
      );
    }

    if (apiKey.startsWith('xsmtpsib-')) {
      console.error(
        'Brevo API Error: NEXT_BREVO_API_KEY in .env is an SMTP key ("xsmtpsib-..."). Brevo REST API requires an API key starting with "xkeysib-...".'
      );
      return NextResponse.json(
        {
          error:
            'Brevo API Key error: NEXT_BREVO_API_KEY is an SMTP Key (xsmtpsib-). Please use a Brevo v3 API Key (xkeysib-).',
        },
        { status: 500 }
      );
    }

    const nameParts = fullLegalName.split(/\s+/);
    const firstName = preferredName || nameParts[0] || fullLegalName;
    const lastName = nameParts.slice(1).join(' ');
    const listId = parseInt(
      process.env.NEXT_BREVO_JSW_LIST_ID || process.env.NEXT_BREVO_LIST_ID || '3',
      10
    );

    // 1. Save applicant to Brevo Contacts
    const contactRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        emailBlacklisted: false,
        attributes: {
          FIRSTNAME: firstName,
          ...(lastName && { LASTNAME: lastName }),
          PHONE: whatsapp,
          CITY: countryCity,
          PATHWAY: pathway,
          ...(body.highestQualification && {
            QUALIFICATION: body.highestQualification.trim(),
          }),
          ...(body.currentOccupation && {
            OCCUPATION: body.currentOccupation.trim(),
          }),
          ...(body.organisation && { ORGANISATION: body.organisation.trim() }),
          ...(body.dateOfBirth && { DATE_OF_BIRTH: body.dateOfBirth }),
          ...(body.howHeard && { HOW_HEARD: body.howHeard.trim() }),
        },
        listIds: Number.isNaN(listId) ? [3] : [listId],
        updateEnabled: true,
      }),
    });

    if (!contactRes.ok) {
      const contactError = await contactRes.json().catch(() => ({}));
      console.error('Brevo Contact Error:', contactError);
      return NextResponse.json(
        {
          error:
            contactError?.message ||
            'Failed to save applicant details to Brevo.',
        },
        { status: 500 }
      );
    }

    // 2. Send confirmation email to the applicant via Brevo
    const safeName = escapeHtml(firstName);
    const safeFullName = escapeHtml(fullLegalName);
    const safeEmail = escapeHtml(email);
    const safeWhatsapp = escapeHtml(whatsapp);
    const safeLocation = escapeHtml(countryCity);
    const safePathway = escapeHtml(pathway);

    const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: {
          email: 'no-reply@christsvictoriousnation.org',
          name: 'Joseph School of Wisdom',
        },
        to: [{ email, name: fullLegalName }],
        subject: 'JSW 2027 · Your Application Has Been Received',
        htmlContent: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8" />
            <title>JSW 2027 Application Received</title>
          </head>
          <body style="margin:0;padding:0;background-color:#0b0b0b;color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;">
            <div style="max-width:600px;margin:0 auto;padding:32px 20px;">
              <div style="background-color:#141414;border:1px solid #27272a;border-radius:16px;overflow:hidden;">
                <div style="height:4px;background:linear-gradient(90deg,#d97706,#f59e0b,#fbbf24);"></div>
                <div style="padding:32px 28px;">
                  <p style="margin:0 0 8px;color:#fbbf24;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:700;">
                    JSW 2027 · Inaugural Cohort
                  </p>
                  <h1 style="margin:0 0 16px;color:#ffffff;font-size:24px;line-height:1.3;">
                    Application Received
                  </h1>
                  <p style="margin:0 0 18px;color:#d4d4d8;font-size:15px;line-height:1.6;">
                    Dear <strong style="color:#ffffff;">${safeName}</strong>,
                  </p>
                  <p style="margin:0 0 22px;color:#d4d4d8;font-size:15px;line-height:1.6;">
                    Thank you for applying to the <strong style="color:#ffffff;">Joseph School of Wisdom (JSW 2027)</strong>.
                    We have received your application and recorded your details. Our admissions team will review your submission and reach out with next steps.
                  </p>

                  <div style="background-color:#0d0d0d;border:1px solid #27272a;border-radius:12px;padding:18px 20px;margin-bottom:24px;">
                    <p style="margin:0 0 10px;color:#fbbf24;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;font-weight:700;">
                      Application Summary
                    </p>
                    <p style="margin:6px 0;color:#e4e4e7;font-size:14px;"><strong>Full Name:</strong> ${safeFullName}</p>
                    <p style="margin:6px 0;color:#e4e4e7;font-size:14px;"><strong>Email:</strong> ${safeEmail}</p>
                    <p style="margin:6px 0;color:#e4e4e7;font-size:14px;"><strong>WhatsApp:</strong> ${safeWhatsapp}</p>
                    <p style="margin:6px 0;color:#e4e4e7;font-size:14px;"><strong>Location:</strong> ${safeLocation}</p>
                    <p style="margin:6px 0;color:#e4e4e7;font-size:14px;"><strong>Selected Pathway:</strong> ${safePathway}</p>
                  </div>

                  <p style="margin:0;color:#a1a1aa;font-size:13px;line-height:1.5;">
                    Warm regards,<br />
                    <strong style="color:#ffffff;">Joseph School of Wisdom Admissions</strong><br />
                    Christ's Victorious Army
                  </p>
                </div>
              </div>
            </div>
          </body>
          </html>
        `,
      }),
    });

    if (!emailRes.ok) {
      const emailError = await emailRes.json().catch(() => ({}));
      console.error('Brevo Email Error:', emailError);
      return NextResponse.json(
        {
          error:
            emailError?.message ||
            'Application saved, but failed to send confirmation email.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Application submitted successfully.' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('JSW Application Error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to submit application.' },
      { status: 500 }
    );
  }
}
