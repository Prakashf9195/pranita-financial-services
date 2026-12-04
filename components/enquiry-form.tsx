'use client';
import { useState } from 'react';

const services = ['Mutual Funds','Bonds & NCDs','PMS & AIF','Financial Planning','Portfolio Review','NPS','General enquiry'];
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || '';

export function EnquiryForm(){
  const [status,setStatus] = useState('');
  function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!contactEmail){
      setStatus('Enquiry submission is not activated yet. Please contact the website owner for the official contact details.');
      return;
    }
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website enquiry: ${String(form.get('service') || 'General enquiry')}`);
    const body = encodeURIComponent([
      `Name: ${form.get('fullName')}`,
      `Mobile: ${form.get('phone')}`,
      `Email: ${form.get('email') || 'Not provided'}`,
      `Service: ${form.get('service')}`,
      `Message: ${form.get('message') || 'Not provided'}`,
      `Consent: ${form.get('consent') === 'yes' ? 'Yes' : 'No'}`
    ].join('\n'));
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus('Your email application should open with the enquiry details. Please send the email to complete your enquiry.');
  }
  return <form className="form" onSubmit={submit}>
    <div className="form-row">
      <label>Full name<input name="fullName" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name"/></label>
      <label>Mobile number<input name="phone" inputMode="tel" autoComplete="tel" required pattern="[0-9+() -]{8,18}" placeholder="Your contact number"/></label>
    </div>
    <div className="form-row">
      <label>Email address <span className="optional">(optional)</span><input name="email" type="email" autoComplete="email" maxLength={160} placeholder="you@example.com"/></label>
      <label>I'm interested in<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s}>{s}</option>)}</select></label>
    </div>
    <label>How can we help? <span className="optional">(optional)</span><textarea name="message" rows={4} maxLength={1500} placeholder="Briefly tell us what you would like to discuss"/></label>
    <label className="consent"><input type="checkbox" name="consent" value="yes" required/> I agree to be contacted regarding this enquiry and have read the privacy notice.</label>
    <button className="button">Prepare enquiry email <span>↗</span></button>
    {status&&<p className="form-status" role="status">{status}</p>}
    <p className="fine-print">This free static website does not store form submissions. If an official contact email is configured, this form opens your email application. Please do not submit PAN, Aadhaar, bank details, passwords or other sensitive financial information.</p>
  </form>
}
