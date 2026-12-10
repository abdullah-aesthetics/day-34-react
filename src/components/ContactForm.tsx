import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { ContactErrors, ContactValues, FieldName } from "../types/landing.ts";
import { validateContact } from "../utils/validation.ts";
import FormField from "./FormField.tsx";

const emptyValues: ContactValues = { name: "", email: "", subject: "", message: "" };

function ContactForm() {
  // The text of every field. The inputs show these values (controlled inputs).
  const [values, setValues] = useState<ContactValues>(emptyValues);
  // The error messages (empty object = no errors)
  const [errors, setErrors] = useState<ContactErrors>({});
  // The name of the person who just sent a message, or null when nothing was sent
  const [sentBy, setSentBy] = useState<string | null>(null);

  // handleChange("name") returns the function that React calls on every keystroke.
  // That is how we pass an argument (the field name) to an event handler.
  function handleChange(field: FieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const newValue = event.target.value;

      // Never change "values" directly: create a NEW object with the spread operator
      setValues((previous) => ({ ...previous, [field]: newValue }));

      // The user is fixing the field, so remove its error message
      setErrors((previous) => ({ ...previous, [field]: undefined }));
      setSentBy(null); // hide the old success message
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    const newErrors = validateContact(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSentBy(null);
      return; // invalid: do not send anything
    }

    // Valid: in a real app we would send the data to a server here
    setSentBy(values.name.trim());
    setValues(emptyValues); // reset the form
  }

  const errorCount = Object.values(errors).filter((message) => message !== undefined).length;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {errorCount > 0 && (
        <p className="form-summary" role="alert">
          Please fix {errorCount} {errorCount === 1 ? "field" : "fields"} and try again.
        </p>
      )}

      {sentBy !== null && (
        <p className="form-success" role="status">
          Thank you, {sentBy}! Your message has been sent. We will reply within one working day.
        </p>
      )}

      <div className="form-row">
        <FormField
          id="name"
          label="Full name"
          value={values.name}
          error={errors.name}
          onChange={handleChange("name")}
          autoComplete="name"
        />
        <FormField
          id="email"
          label="Email address"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={handleChange("email")}
          autoComplete="email"
        />
      </div>

      <FormField
        id="subject"
        label="Subject"
        value={values.subject}
        error={errors.subject}
        onChange={handleChange("subject")}
      />

      <FormField
        id="message"
        label="Message"
        multiline
        value={values.message}
        error={errors.message}
        onChange={handleChange("message")}
      />

      <button className="btn btn-primary" type="submit">
        Send message
      </button>
    </form>
  );
}

export default ContactForm;
