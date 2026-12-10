import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, MouseEvent } from "react";
import { isValidEmail } from "../utils/validation.ts";

interface TrialModalProps {
  onClose: () => void;
}

// The App shows this component only while the modal is open ({isOpen && <TrialModal />}).
// When it closes, the component is removed and its state is thrown away,
// so it always opens fresh.
function TrialModal({ onClose }: TrialModalProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  // Close with the Escape key
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (email.trim() === "") {
      setError("Please enter your email address.");
    } else if (!isValidEmail(email)) {
      setError("Please enter a valid email, like name@example.com.");
    } else {
      setConfirmedEmail(email.trim());
    }
  }

  // Clicking the dark area around the window closes it (clicking inside does not)
  function handleOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="trial-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close window">
          &times;
        </button>

        {confirmedEmail === null ? (
          <>
            <h2 id="trial-title">Start your 14-day free trial</h2>
            <p className="modal-text">
              Every feature is included and no credit card is needed. Enter your email and we will
              send you a link to create your first monitor.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className={error ? "form-field has-error" : "form-field"}>
                <label htmlFor="trial-email">Work email</label>
                <input
                  id="trial-email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  autoComplete="email"
                  autoFocus
                  aria-invalid={error !== ""}
                  aria-describedby={error ? "trial-email-error" : undefined}
                />
                {error && (
                  <p className="field-error" id="trial-email-error">
                    {error}
                  </p>
                )}
              </div>

              <button className="btn btn-primary modal-submit" type="submit">
                Create my account
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 id="trial-title">Check your inbox</h2>
            <p className="modal-text" role="status">
              We sent a link to <strong>{confirmedEmail}</strong>. Open it to create your first
              monitor.
            </p>
            <button className="btn btn-dark modal-submit" type="button" onClick={onClose}>
              Done
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TrialModal;
