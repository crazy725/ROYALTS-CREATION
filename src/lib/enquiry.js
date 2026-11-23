export async function submitEnquiry(payload) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (!endpoint) return { configured: false };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("We could not send your enquiry. Please try WhatsApp or email instead.");
  return { configured: true };
}
