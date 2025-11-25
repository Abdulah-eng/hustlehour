import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

type FormData = {
  name: string
  email: string
  phone: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const body: FormData = await request.json()
    const { name, email, phone, message } = body

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and phone are required' },
        { status: 400 }
      )
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Email to event organizer
    const organizerMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.ORGANIZER_EMAIL || process.env.SMTP_USER,
      subject: `New Registration: ${name} - Hustle Hour 2024`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #050505; color: #e5e7eb; padding: 20px;">
          <h2 style="color: #b11226; border-bottom: 2px solid #b11226; padding-bottom: 10px;">
            New Registration for Hustle Hour 2024
          </h2>
          <div style="background-color: #070707; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <p><strong style="color: #b11226;">Name:</strong> ${name}</p>
            <p><strong style="color: #b11226;">Email:</strong> ${email}</p>
            <p><strong style="color: #b11226;">Phone:</strong> ${phone}</p>
            ${message ? `<p><strong style="color: #b11226;">Message:</strong><br>${message.replace(/\n/g, '<br>')}</p>` : ''}
          </div>
          <p style="margin-top: 20px; color: #9ca3af; font-size: 12px;">
            Registration received on ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    }

    // Confirmation email to registrant
    const confirmationMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Registration Confirmed - Hustle Hour 2024',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #050505; color: #e5e7eb; padding: 20px;">
          <h2 style="color: #b11226; border-bottom: 2px solid #b11226; padding-bottom: 10px;">
            Registration Confirmed
          </h2>
          <div style="background-color: #070707; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <p>Dear ${name},</p>
            <p>Thank you for registering for <strong style="color: #b11226;">Hustle Hour 2024</strong>!</p>
            <p>We have received your registration and are excited to have you join us.</p>
            <div style="margin: 20px 0; padding: 15px; background-color: #0b0b0b; border-left: 3px solid #b11226;">
              <p><strong>Event Details:</strong></p>
              <p>📅 <strong>Date:</strong> 9 December 2024</p>
              <p>⏰ <strong>Time:</strong> 12:00 PM - 2:00 PM</p>
              <p>📍 <strong>Venue:</strong> SEECS Seminar Hall, NUST</p>
            </div>
            <p>We'll send you a confirmation email with further details closer to the event date.</p>
            <p>If you have any questions, please feel free to contact us at <a href="mailto:${process.env.ORGANIZER_EMAIL || 'info@hustlehour.com'}" style="color: #b11226;">${process.env.ORGANIZER_EMAIL || 'info@hustlehour.com'}</a></p>
            <p style="margin-top: 30px;">Best regards,<br><strong style="color: #b11226;">Hustle Hour Team</strong></p>
          </div>
        </div>
      `,
    }

    // Send both emails
    await transporter.sendMail(organizerMailOptions)
    await transporter.sendMail(confirmationMailOptions)

    return NextResponse.json(
      { message: 'Registration successful! Confirmation email sent.' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Failed to process registration. Please try again later.' },
      { status: 500 }
    )
  }
}

