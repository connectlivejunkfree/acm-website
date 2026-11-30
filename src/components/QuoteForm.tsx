"use client";

import { useState } from "react";

type Props = { towns: string[] };

/**
 * Free-estimate request. In this milestone it is not connected to email:
 * submitting shows a preview notice and sends nothing anywhere.
 */
export function QuoteForm({ towns }: Props) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-note" role="status">
        <strong>Preview only.</strong> This form is not connected yet, so nothing was sent. In the finished
        site, the request goes to the ACM team and you get a short email saying they will call to arrange a
        visit.
      </div>
    );
  }

  return (
    <form
      className="quote-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="q-name">Name</label>
        <input id="q-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="q-phone">Phone</label>
        <input id="q-phone" name="phone" type="tel" autoComplete="tel" required />
      </div>
      <div className="field">
        <label htmlFor="q-email">Email</label>
        <input id="q-email" name="email" type="email" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="q-town">Town</label>
        <select id="q-town" name="town" defaultValue="">
          <option value="" disabled>
            Choose your town
          </option>
          {towns.map((t) => (
            <option key={t}>{t}</option>
          ))}
          <option>Somewhere else</option>
        </select>
      </div>
      <fieldset className="field field--wide">
        <legend>What is the project?</legend>
        <div className="chips">
          {["Windows", "Entry door", "Patio door", "Egress window", "Not sure yet"].map((v) => (
            <label key={v} className="chip">
              <input type="checkbox" name="interest" value={v} />
              <span>{v}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field field--wide">
        <label htmlFor="q-msg">
          Anything else? <span className="optional">(optional)</span>
        </label>
        <textarea id="q-msg" name="message" rows={3} />
      </div>
      <div className="field--wide quote-form__foot">
        <button className="btn btn--primary" type="submit">
          Request my free estimate
        </button>
        <p className="small">We call you back to arrange a visit. Submitting is a request, not a booking.</p>
      </div>
    </form>
  );
}
