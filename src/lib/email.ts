import nodemailer from 'nodemailer';

// Store the test account globally so we don't create one on every request in development
let testAccount: nodemailer.TestAccount | null = null;
let transporter: nodemailer.Transporter | null = null;

export async function sendEmail({
  to,
  subject,
  html
}: {
  to: string;
  subject: string;
  html: string;
}) {
  try {
    // If we have actual SMTP credentials in the environment (e.g. Resend, SendGrid) we use them
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      if (!transporter) {
        transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
      }
    } else {
      // Use Ethereal Email for local testing (No setup required!)
      if (!testAccount) {
        testAccount = await nodemailer.createTestAccount();
      }
      if (!transporter) {
        transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
      }
    }

    const info = await transporter.sendMail({
      from: '"L\'Essence Parfums" <noreply@lessence.com>', // sender address
      to, // list of receivers
      subject, // Subject line
      html, // html body
    });

    console.log("Message sent: %s", info.messageId);
    
    // Only print the test URL if using Ethereal
    if (!process.env.SMTP_HOST) {
      const testMessageUrl = nodemailer.getTestMessageUrl(info);
      console.log("\n=======================================================");
      console.log("✨ TEST EMAIL SENT! VIEW IT IN YOUR BROWSER:");
      console.log("👉 " + testMessageUrl);
      console.log("=======================================================\n");
    }

    return info;

  } catch (error) {
    console.error("Error sending email", error);
    // We don't throw to not break the registration flow, just log it.
  }
}
