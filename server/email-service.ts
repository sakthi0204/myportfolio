import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.log("SendGrid API key not found, email notifications will be disabled");
}

const mailService = new MailService();
if (process.env.SENDGRID_API_KEY) {
  mailService.setApiKey(process.env.SENDGRID_API_KEY);
}

interface ContactEmailParams {
  name: string;
  email: string;
  subject?: string | null | undefined;
  message: string;
  submittedAt: Date;
}

const portfolioEmail = 'sakthiprakash@zohomail.in';

export async function sendContactNotification(
  contactData: ContactEmailParams
): Promise<boolean> {
  try {
    if (!process.env.SENDGRID_API_KEY) {
      console.log("SendGrid not configured, skipping email notification");
      return false;
    }

    const toEmail = process.env.TO_EMAIL || portfolioEmail;
    const fromEmail = process.env.FROM_EMAIL || portfolioEmail;
    
    const emailSubject = contactData.subject 
      ? `Portfolio Contact: ${contactData.subject}`
      : 'New Portfolio Contact Form Submission';

    const htmlContent = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 0 auto; padding: 20px; background-color: #f8fafc;">
        <div style="background-color: white; padding: 35px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); border: 1px solid #e2e8f0;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1e40af; margin: 0; font-size: 24px; font-weight: 700;">
              📧 New Portfolio Contact
            </h1>
            <div style="width: 60px; height: 3px; background: linear-gradient(90deg, #3b82f6, #8b5cf6); margin: 15px auto; border-radius: 2px;"></div>
          </div>
          
          <div style="background-color: #f1f5f9; padding: 25px; border-radius: 8px; margin-bottom: 25px; border-left: 4px solid #3b82f6;">
            <h2 style="color: #334155; margin: 0 0 20px 0; font-size: 18px; font-weight: 600;">👤 Contact Information</h2>
            <div style="display: grid; gap: 12px;">
              <div style="display: flex; align-items: center;">
                <span style="color: #64748b; font-weight: 500; min-width: 80px;">Name:</span>
                <span style="color: #1e293b; font-weight: 600; margin-left: 10px;">${contactData.name}</span>
              </div>
              <div style="display: flex; align-items: center;">
                <span style="color: #64748b; font-weight: 500; min-width: 80px;">Email:</span>
                <a href="mailto:${contactData.email}" style="color: #2563eb; text-decoration: none; font-weight: 600; margin-left: 10px;">${contactData.email}</a>
              </div>
              ${contactData.subject ? `
              <div style="display: flex; align-items: center;">
                <span style="color: #64748b; font-weight: 500; min-width: 80px;">Subject:</span>
                <span style="color: #1e293b; font-weight: 600; margin-left: 10px;">${contactData.subject}</span>
              </div>` : ''}
              <div style="display: flex; align-items: center;">
                <span style="color: #64748b; font-weight: 500; min-width: 80px;">Date:</span>
                <span style="color: #1e293b; margin-left: 10px;">${contactData.submittedAt.toLocaleString('en-IN', { 
                  timeZone: 'Asia/Kolkata',
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
            </div>
          </div>
          
          <div style="margin-bottom: 25px;">
            <h2 style="color: #334155; margin: 0 0 15px 0; font-size: 18px; font-weight: 600;">💬 Message Content</h2>
            <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; border: 2px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
              <p style="margin: 0; line-height: 1.7; color: #374151; white-space: pre-wrap; font-size: 15px;">${contactData.message}</p>
            </div>
          </div>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; text-align: center; border: 1px solid #e2e8f0;">
            <p style="color: #64748b; font-size: 13px; margin: 0 0 8px 0;">
              💡 <strong>Quick Actions:</strong>
            </p>
            <div style="margin-top: 15px;">
              <a href="mailto:${contactData.email}?subject=Re: ${contactData.subject || 'Your Portfolio Inquiry'}" 
                 style="background-color: #3b82f6; color: white; padding: 8px 16px; text-decoration: none; border-radius: 6px; font-weight: 500; font-size: 14px; display: inline-block;">
                📧 Reply Directly
              </a>
            </div>
            <p style="color: #64748b; font-size: 12px; margin: 15px 0 0 0;">
              This message was sent from your portfolio contact form at ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
            </p>
          </div>
        </div>
      </div>
    `;

    const textContent = `
📧 NEW PORTFOLIO CONTACT

👤 CONTACT INFORMATION:
Name: ${contactData.name}
Email: ${contactData.email}
${contactData.subject ? `Subject: ${contactData.subject}` : ''}
Submitted: ${contactData.submittedAt.toLocaleString('en-IN', { 
  timeZone: 'Asia/Kolkata',
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})} (IST)

💬 MESSAGE CONTENT:
${contactData.message}

💡 QUICK ACTIONS:
Reply directly to: ${contactData.email}

---
This message was sent from your portfolio contact form.
You can reply directly to this email to respond to ${contactData.name}.
    `;

    const emailConfig: any = {
      to: toEmail,
      from: fromEmail,
      subject: emailSubject,
      text: textContent,
      html: htmlContent,
    };
    
    emailConfig.replyTo = contactData.email;
    
    await mailService.send(emailConfig);

    console.log('Contact notification email sent successfully');
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function isEmailConfigured(): boolean {
  return !!process.env.SENDGRID_API_KEY;
}