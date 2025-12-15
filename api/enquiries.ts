import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    if (
      !process.env.RESEND_API_KEY ||
      !process.env.ADMIN_EMAIL ||
      !process.env.FROM_EMAIL
    ) {
      return new Response(
        JSON.stringify({ error: "Server configuration error" }),
        { status: 500 }
      );
    }

    const body = await req.json();

    const {
      fullName,
      email,
      companyName,
      phoneNumber,
      projectType,
      parkingSystem,
      numberOfCars,
      projectLocation,
      message,
    } = body;

    // Required field validation
    if (!fullName || !phoneNumber) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    const safe = (value?: string | number | null) =>
      value !== undefined && value !== null && value !== ""
        ? String(value)
        : "-";

    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: [process.env.ADMIN_EMAIL],
      subject: `New Enquiry from ${fullName}`,
      html: `
        <h2>New Website Enquiry</h2>

        <table style="border-collapse:collapse;">
          <tr><td><strong>Name</strong></td><td>: ${safe(fullName)}</td></tr>
          <tr><td><strong>Phone</strong></td><td>: ${safe(
            phoneNumber
          )}</td></tr>
          <tr><td><strong>Email</strong></td><td>: ${safe(email)}</td></tr>
          <tr><td><strong>Company</strong></td><td>: ${safe(
            companyName
          )}</td></tr>
          <tr><td><strong>Project Type</strong></td><td>: ${safe(
            projectType
          )}</td></tr>
          <tr><td><strong>Parking System</strong></td><td>: ${safe(
            parkingSystem
          )}</td></tr>
          <tr><td><strong>Number of Cars</strong></td><td>: ${safe(
            numberOfCars
          )}</td></tr>
          <tr><td><strong>Location</strong></td><td>: ${safe(
            projectLocation
          )}</td></tr>
        </table>

        <p><strong>Message:</strong></p>
        <pre style="white-space:pre-wrap;font-family:inherit;">
${safe(message)}
        </pre>
      `,
    });

    if (typeof email === "string" && email.includes("@")) {
      await resend.emails.send({
        from: process.env.FROM_EMAIL!,
        to: [email],
        subject: "Thank you for contacting Nor-Tech",
        html: `
      <p>Hi ${fullName},</p>
      <p>Thank you for reaching out to <strong>Nor-Tech</strong>.</p>
      <p>We have received your enquiry and our team will get back to you within 24 hours.</p>
      <p>If your request is urgent, feel free to call us directly.</p>
      <br/>
      <p>Regards,<br/>Nor-Tech Team</p>
    `,
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return new Response(JSON.stringify({ error: "Failed to send enquiry" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
