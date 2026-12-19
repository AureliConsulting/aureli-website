// Adapter boundary for a future server-verified provider event. No public endpoint.
// A provider-specific verifier must authenticate the raw delivery and resolve
// a stable series key across retries and reschedules before calling this hook.
export async function verifiedBooking(raw, { verify, claimAndQueue }) {
  const confirmation = await verify(raw);
  if (
    !confirmation?.verified ||
    !confirmation.series ||
    confirmation.state !== "confirmed" ||
    !confirmation.measurementAllowed
  )
    return false;
  return claimAndQueue(confirmation.series, {
    name: "booking_verified",
    journey: "audit",
  });
}
