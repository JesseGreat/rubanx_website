export const contactPage = {
  heading: "Start a project",
  lede: "Tell us what you need built. We reply within one working day and tell you plainly whether we are the right team for it.",
  form: {
    heading: "Send us a message",
    submitLabel: "Send message",
    sendingLabel: "Sending",
    successHeading: "Message sent",
    successBody:
      "Thank you. We have your message and will reply within one working day.",
    errorHeading: "Message not sent",
    errorBody:
      "Something went wrong at our end. Please try again, or reach us on WhatsApp.",
  },
  booking: {
    heading: "Rather talk it through?",
    body: "Book a thirty minute call at a time that suits you.",
    label: "Book a call",
    // TODO: client to supply the Cal.com or Calendly URL.
    // Set NEXT_PUBLIC_BOOKING_URL in the environment to enable this block.
    pending: "Use the form or message us on WhatsApp and we will set a time with you.",
  },
  details: {
    heading: "Company details",
  },
};

export const projectTypes = [
  "Custom web application",
  "Mobile app",
  "Business website or e-commerce",
  "Product and UI/UX design",
  "Systems integration or APIs",
  "Support, hosting and maintenance",
  "Not sure yet",
] as const;

/*
  Budget ranges are drawn per currency in src/lib/countries.ts, so a visitor
  sees them in the currency of the country they choose.
*/

export const formLabels = {
  name: "Your name",
  company: "Company",
  email: "Email address",
  phone: "Phone number",
  projectType: "What do you need built?",
  country: "Country",
  budget: "Budget range",
  budgetCurrency: "Shown in",
  message: "Tell us about the project",
  optional: "optional",
  choose: "Choose one",
};
