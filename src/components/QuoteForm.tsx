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
      <div className="field">
        <label htmlFor="q-size">Project size</label>
        <select id="q-size" name="size" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>One door or window</option>
          <option>2 to 5 openings</option>
          <option>6 to 15 openings</option>
          <option>Whole home</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-budget">
          Budget in mind <span className="optional">(optional)</span>
        </label>
        <select id="q-budget" name="budget" defaultValue="">
          <option value="">Not sure yet</option>
          <option>Under $5,000</option>
          <option>$5,000 to $15,000</option>
          <option>$15,000 to $40,000</option>
          <option>Over $40,000</option>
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
          Request my free consultation
        </button>
        <p className="small">We call you back to arrange a visit. Submitting is a request, not a booking.</p>
      </div>
    </form>
  );
}
