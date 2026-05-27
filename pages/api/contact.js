import nodemailer from 'nodemailer';

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body || {};

  console.log('Contact API: received request', { name, email, subject });

  if (!name || !email || !subject || !message) {
    console.error('Contact API: missing required fields', { name, email, subject, message });
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (!validateEmail(email)) {
    console.error('Contact API: invalid email address', email);
    return res.status(400).json({ error: 'Invalid email address' });
  }

  // Load SMTP configuration from environment variables
  const SMTP_HOST = process.env.SMTP_HOST;
  const SMTP_PORT = process.env.SMTP_PORT;
  const SMTP_USER = process.env.SMTP_USER;
  const SMTP_PASS = process.env.SMTP_PASS;
  const TO_EMAIL = process.env.TO_EMAIL || 'dstudio.devs.web@gmail.com';

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    console.error('Missing SMTP configuration in environment variables');
    return res.status(500).json({ error: 'Email service is not configured' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: parseInt(SMTP_PORT, 10),
      secure: SMTP_PORT === '465',
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
      }
    });

    const mailOptions = {
      from: `${name} <${SMTP_USER}>`,
      to: TO_EMAIL,
      subject: `[Portfolio Contact] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Subject:</strong> ${subject}</p>
             <hr />
             <p>${message.replace(/\n/g, '<br/>')}</p>`
    };

    await transporter.sendMail(mailOptions);

    console.log('Contact API: email sent successfully to', TO_EMAIL);
    return res.status(200).json({ ok: true, source: 'smtp' });
  } catch (err) {
    console.error('Error sending contact email:', err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}
