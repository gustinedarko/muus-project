import { useState } from 'react';
import { PageBanner, SectionHeading } from '../components/UI.jsx';

export function ContactPage() {

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault(); setStatus('Thank you. The form is ready for a backend or email-service connection; no message has been sent yet.');
  };

  return <>
    <PageBanner eyebrow="GET IN TOUCH" title="LET’S BUILD SOMETHING MEANINGFUL TOGETHER" copy="We welcome enquiries about strategic partnerships, investment opportunities and our project initiatives." image="photo-1497366754035-f200968a6e72" />
    <section className="contact section-white">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-intro">
            <SectionHeading eyebrow="CONTACT MUUS" title="LET’S START A CONVERSATION" copy="Whether you are exploring a strategic partnership, discussing an investment opportunity or seeking further information about our projects, we welcome the opportunity to connect." />
            <div className="contact-detail">
              <span>ADDRESS</span>
              <p>P.O. Box CT 3124,<br />Accra, Ghana,<br />West Africa</p>
            </div>
            <div className="contact-detail">
              <span>EMAIL</span>
              <p>
                <a href="mailto:g@gmail.com">govmuus@gmail.com</a><br />
                <a href="mailto:info@muusgroup.com">info@muusgroup.com</a><br />
                <a href="mailto:ceo@muusgroup.com">ceo@muusgroup.com</a>
              </p>
            </div>
            <div className="contact-detail">
              <span>TELEPHONE</span>
              <p><a href="tel:+233559961480">+233 55 996 1480</a><br />
                <a href="tel:+233272001673">+233 27 200 1673</a><br />
                <a href="tel:+233530061336">+233 53 006 1336</a>
              </p>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <label>FULL NAME<input name="name" required value={form.name} onChange={update} placeholder="Your name" />
              </label>
              <label>EMAIL ADDRESS<input name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" />
              </label>
            </div>
            <div className="form-row">
              <label>PHONE NUMBER<input name="phone" value={form.phone} onChange={update} placeholder="+233" />
              </label>
              <label>SUBJECT<input name="subject" required value={form.subject} onChange={update} placeholder="How can we help?" />
              </label>
            </div>
            <label>MESSAGE<textarea name="message" required rows="5" value={form.message} onChange={update} placeholder="Tell us about your enquiry" />
            </label>
            <button className="btn btn-dark" type="submit">SEND MESSAGE →</button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  </>
}
