'use client';
import { useState } from 'react';

const CONTACT_EMAIL = 'your-email@example.com';

export default function EnquiryForm() {
  const [status, setStatus] = useState('');
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (CONTACT_EMAIL === 'your-email@example.com') {
      setStatus('Add your real business email to CONTACT_EMAIL in components/EnquiryForm.js first.');
      return;
    }
    const subject = encodeURIComponent(`Machine enquiry from ${data.get('business')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nBusiness/location: ${data.get('business')}\nLocation type: ${data.get('type')}\n\nOpportunity:\n${data.get('message')}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus('Your email app should now open with the enquiry prepared.');
  }
  return (
    <form className="enquiryForm" onSubmit={submit}>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Business or location<input name="business" autoComplete="organization" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      <label>Location type<select name="type"><option>Salon or beauty space</option><option>University or accommodation</option><option>Gym or wellness space</option><option>Shopping or lifestyle venue</option><option>Event or pop-up</option><option>Other</option></select></label>
      <label className="full">Tell us about the opportunity<textarea name="message" rows="5" required /></label>
      <button className="button primary full" type="submit">Send enquiry</button>
      <p className="formStatus full" aria-live="polite">{status}</p>
    </form>
  );
}
