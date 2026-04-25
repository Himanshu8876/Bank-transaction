const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        type: 'OAuth2',
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN,
    },
});

// Verify the connection configuration
transporter.verify((error, success) => {
    if (error) {
        console.error('Error connecting to email server:', error);
    } else {
        console.log('Email server is ready to send messages');
    }
});


// Function to send email
const sendEmail = async (to, subject, text, html) => {
    try {
        const info = await transporter.sendMail({
            from: `"Backend Ledger" <${process.env.EMAIL_USER}>`, // sender address
            to, // list of receivers
            subject, // Subject line
            text, // plain text body
            html, // html body
        });

        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
    } catch (error) {
        console.error('Error sending email:', error);
    }
};


async function sendRegistrationEmail(userEmail, name) {
    try {
        const subject = 'Account Successfully Created | Backend Ledger';

        const text = `Hello ${name},

Your account has been successfully created with Backend Ledger.

You can now securely access your account and begin using our services.

If you did not initiate this request, please contact support immediately.

Regards,
Backend Ledger Security Team`;

        const html = `
        <div style="margin:0; padding:0; background-color:#000; font-family:Arial, sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#000; padding:40px 0;">
                <tr>
                    <td align="center">
                        <table width="600" cellpadding="0" cellspacing="0" style="background:#fff; border-radius:10px; overflow:hidden;">
                            
                            <!-- Header -->
                            <tr>
                                <td style="padding:25px 30px; background:#000; color:#fff; text-align:left;">
                                    <h2 style="margin:0; font-size:20px; letter-spacing:1px;">
                                        Backend Ledger
                                    </h2>
                                    <p style="margin:5px 0 0; font-size:12px; color:#bbb;">
                                        Secure Financial Infrastructure
                                    </p>
                                </td>
                            </tr>

                            <!-- Body -->
                            <tr>
                                <td style="padding:40px 30px; color:#000;">
                                    
                                    <h3 style="margin-top:0; font-size:18px;">Account Confirmation</h3>

                                    <p style="font-size:15px; line-height:1.6;">
                                        Hello <strong>${name}</strong>,
                                    </p>

                                    <p style="font-size:15px; line-height:1.6;">
                                        Your account has been successfully created. You can now securely access Backend Ledger and begin using our financial services.
                                    </p>

                                    <!-- Info Box -->
                                    <div style="border:1px solid #ddd; padding:20px; margin:25px 0; border-radius:6px; background:#f9f9f9;">
                                        <p style="margin:0; font-size:14px;">
                                            <strong>Status:</strong> Active <br/>
                                            <strong>Access:</strong> Enabled <br/>
                                            <strong>Security:</strong> Protected
                                        </p>
                                    </div>

                                    <!-- Button -->
                                    <div style="text-align:center; margin-top:30px;">
                                        <a href="#" style="
                                            background:#000;
                                            color:#fff;
                                            padding:12px 28px;
                                            text-decoration:none;
                                            font-size:14px;
                                            font-weight:bold;
                                            border-radius:4px;
                                            letter-spacing:0.5px;
                                        ">
                                            ACCESS YOUR ACCOUNT
                                        </a>
                                    </div>

                                    <!-- Warning -->
                                    <p style="font-size:13px; color:#555; margin-top:30px;">
                                        If you did not initiate this request, please contact our support team immediately.
                                    </p>

                                </td>
                            </tr>

                            <!-- Footer -->
                            <tr>
                                <td style="padding:20px 30px; background:#000; color:#aaa; font-size:12px; text-align:center;">
                                    © 2026 Backend Ledger. All rights reserved.<br/>
                                    This is an automated message. Please do not reply.
                                </td>
                            </tr>

                        </table>
                    </td>
                </tr>
            </table>
        </div>
        `;

        await sendEmail(userEmail, subject, text, html);

        console.log(`✅ Bank-style email sent to ${userEmail}`);
    } catch (error) {
        console.error("❌ Error sending email:", error.message);
    }
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Successful!';
    const text = `Hello ${name},\n\nYour transaction of $${amount} to account ${toAccount} was successful.\n\nBest regards,\nThe Backend Ledger Team`;
    const html = `<p>Hello ${name},</p><p>Your transaction of $${amount} to account ${toAccount} was successful.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Failed';
    const text = `Hello ${name},\n\nWe regret to inform you that your transaction of $${amount} to account ${toAccount} has failed. Please try again later.\n\nBest regards,\nThe Backend Ledger Team`;
    const html = `<p>Hello ${name},</p><p>We regret to inform you that your transaction of $${amount} to account ${toAccount} has failed. Please try again later.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

    await sendEmail(userEmail, subject, text, html);
}

module.exports = {
    sendRegistrationEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail
};