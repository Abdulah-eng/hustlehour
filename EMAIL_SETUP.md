# Email Setup Instructions

## Environment Variables (.env.local)

Create a `.env.local` file in the root of your project with the following variables:

```env
# SMTP Email Configuration
# For Gmail, you'll need to use an App Password (not your regular password)
# Go to: Google Account > Security > 2-Step Verification > App passwords

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=Hustle Hour <your-email@gmail.com>

# Email where registration notifications will be sent
ORGANIZER_EMAIL=info@hustlehour.com
```

## Gmail Setup (Recommended)

1. Go to your Google Account settings
2. Enable **2-Step Verification** (if not already enabled)
3. Go to **Security** > **2-Step Verification** > **App passwords**
4. Generate a new app password for "Mail"
5. Use this app password as `SMTP_PASSWORD` (not your regular Gmail password)

## Alternative SMTP Providers

### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
```

### Yahoo
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
```

### SendGrid
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

### Mailgun
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-mailgun-username
SMTP_PASSWORD=your-mailgun-password
```

## Important Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- The `SMTP_FROM` should match your `SMTP_USER` email or be a verified sender
- For production, consider using a dedicated email service like SendGrid or Mailgun
- Test the email functionality after setup

