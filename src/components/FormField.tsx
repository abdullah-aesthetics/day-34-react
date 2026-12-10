import type { ChangeEvent } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  error?: string; // optional: no error means the field is valid
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string;
}

// A label + a controlled input (or textarea) + its error message.
function FormField({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  multiline = false,
  autoComplete
}: FormFieldProps) {
  const errorId = `${id}-error`;
  // Shared by both kinds of field
  const commonProps = {
    id,
    name: id,
    value,
    onChange,
    autoComplete,
    "aria-invalid": error !== undefined,
    "aria-describedby": error !== undefined ? errorId : undefined
  };

  return (
    <div className={error ? "form-field has-error" : "form-field"}>
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...commonProps} rows={5} />
      ) : (
        <input {...commonProps} type={type} />
      )}
      {error && (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
