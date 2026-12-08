"use client";

import { useActionState } from "react";
import { requestCallBack, type CallBackState } from "@/app/(site)/contact/actions";

const initial: CallBackState = { status: "idle", message: "" };

export function CallBackForm() {
  const [state, action, pending] = useActionState(requestCallBack, initial);

  if (state.status === "sent") {
    return (
      <p className="form-message" role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="form">
      {state.status === "error" && (
        <p className="form-message" role="alert">
          {state.message}
        </p>
      )}

      <div className="field">
        <label htmlFor="cb-name">Your name</label>
        <input id="cb-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="cb-phone">Your phone number</label>
        <input id="cb-phone" name="phone" type="tel" autoComplete="tel" required />
      </div>

      <div className="field">
        <label htmlFor="cb-about">What it&rsquo;s about</label>
        <select id="cb-about" name="about" defaultValue="Not sure yet">
          <option>Mediation</option>
          <option>Advocacy</option>
          <option>Tutoring</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <fieldset>
        <legend>Best time to ring you</legend>
        {["Morning", "Around lunch", "Afternoon"].map((time, i) => (
          <label key={time} className="choice">
            <input type="radio" name="time" value={time} defaultChecked={i === 0} />
            {time}
          </label>
        ))}
      </fieldset>

      <label className="choice">
        <input type="checkbox" name="someone-else" />
        I&rsquo;m enquiring for someone else
      </label>

      <button type="submit" className="btn btn-navy" disabled={pending}>
        {pending ? "Sending" : "Ask for a call back"}
      </button>
    </form>
  );
}
