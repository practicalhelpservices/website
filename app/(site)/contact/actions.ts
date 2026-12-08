"use server";

import { site } from "@/lib/site";

export type CallBackState = {
  status: "idle" | "sent" | "error";
  message: string;
};

// The form needs somewhere to send requests. Set CALLBACK_FORM_ENDPOINT in
// the host's environment settings to a form service URL that accepts a JSON
// POST (Formspree's free tier works). Until it is set, the form tells the
// visitor to ring or email, so no request is ever silently lost.
const endpoint = process.env.CALLBACK_FORM_ENDPOINT;

const fallback = `Sorry, the form isn't working right now. Please ring ${site.phone} or email ${site.email}.`;

export async function requestCallBack(
  _prev: CallBackState,
  formData: FormData,
): Promise<CallBackState> {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!name || !phone) {
    return {
      status: "error",
      message: "Please fill in your name and your phone number.",
    };
  }
  if (!endpoint) {
    return { status: "error", message: fallback };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name,
        phone,
        about: String(formData.get("about") ?? ""),
        bestTime: String(formData.get("time") ?? ""),
        forSomeoneElse: formData.get("someone-else") ? "Yes" : "No",
      }),
    });
    if (!res.ok) return { status: "error", message: fallback };
  } catch {
    return { status: "error", message: fallback };
  }

  return {
    status: "sent",
    message: `Thanks, ${name}. I'll ring you back during working hours, ${site.hours}.`,
  };
}
