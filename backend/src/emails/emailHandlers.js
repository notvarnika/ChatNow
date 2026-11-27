import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "../emails/emailTemplates.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`, // <-- FROM .env (sender)
    to: email,                                // <-- FROM auth.controller.js (user)
    subject: "Welcome!",
    html: createWelcomeEmailTemplate(name, clientURL), // <-- FROM auth.controller.js (user)
  });
  

    if(error){
        console.error("Error sending welcome",error);
        throw new Error("Failed to send welcome email")
    }
    console.log("welcome email sent!!")
}