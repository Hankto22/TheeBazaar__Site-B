import nodemailer from "nodemailer";
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT || "587"),
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
    },
});
export const sendEmail = async (to, subject, html) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USERNAME,
            to,
            subject,
            html,
        });
        console.log(`Email sent to ${to}`);
    }
    catch (error) {
        console.error("Email send error:", error);
        throw error;
    }
};
export const sendBookingConfirmation = async (email, booking) => {
    const subject = "Booking Confirmation - Thee Bazaar";
    const html = `
    <h1>Booking Confirmed</h1>
    <p>Dear ${booking.fullName},</p>
    <p>Your booking has been confirmed for ${booking.service.name}.</p>
    <p>Details:</p>
    <ul>
      <li>Service: ${booking.service.name}</li>
      <li>Date: ${booking.pickupDate.toDateString()}</li>
      <li>Time: ${booking.pickupTimeSlot}</li>
      <li>Car: ${booking.carModel}</li>
      <li>Pickup: ${booking.pickupRequested ? booking.pickupAddress : 'No pickup'}</li>
    </ul>
    <p>Thank you for choosing Thee Bazaar!</p>
  `;
    await sendEmail(email, subject, html);
};
export const sendNotification = async (email, notification) => {
    const subject = `Thee Bazaar - ${notification.title}`;
    const html = `
    <h1>${notification.title}</h1>
    <p>${notification.message}</p>
  `;
    await sendEmail(email, subject, html);
};
