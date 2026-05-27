import { motion } from 'framer-motion';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { fadeInUp } from '../animations/motion';
import SocialLinks from './SocialLinks';

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const EMAILJS_PLACEHOLDER_VALUES = new Set([
  'PASTE_PUBLIC_KEY_HERE',
  'your_public_key',
  'your_service_id',
  'your_template_id'
]);

function isValidEmailJSValue(value) {
  return Boolean(value && !EMAILJS_PLACEHOLDER_VALUES.has(value));
}

function getEmailJSConfigError() {
  if (!isValidEmailJSValue(EMAILJS_SERVICE_ID)) return 'EmailJS service ID is missing or still using a placeholder.';
  if (!isValidEmailJSValue(EMAILJS_TEMPLATE_ID)) return 'EmailJS template ID is missing or still using a placeholder.';
  if (!isValidEmailJSValue(EMAILJS_PUBLIC_KEY)) return 'EmailJS public key is missing or still using a placeholder.';
  return '';
}

function maskPublicKey(key = '') {
  if (!key || key.length < 8) return 'not loaded';
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [feedback, setFeedback] = useState('');

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (!form.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    setFeedback('');

    if (!validate()) return;

    const configError = getEmailJSConfigError();
    const emailPayload = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim()
    };

    console.log('Contact form: EmailJS config check', {
      serviceIdLoaded: isValidEmailJSValue(EMAILJS_SERVICE_ID),
      templateIdLoaded: isValidEmailJSValue(EMAILJS_TEMPLATE_ID),
      publicKeyLoaded: isValidEmailJSValue(EMAILJS_PUBLIC_KEY),
      serviceId: EMAILJS_SERVICE_ID || 'not loaded',
      templateId: EMAILJS_TEMPLATE_ID || 'not loaded',
      publicKey: maskPublicKey(EMAILJS_PUBLIC_KEY)
    });
    console.log('Contact form: EmailJS payload fields', Object.keys(emailPayload));

    if (configError) {
      console.error('Contact form: EmailJS configuration error', configError);
      setStatus('error');
      setFeedback('Email service is not configured correctly. Please check the EmailJS settings.');
      return;
    }

    setStatus('loading');

    try {
      console.log('Contact form: sending via EmailJS', {
        serviceId: EMAILJS_SERVICE_ID,
        templateId: EMAILJS_TEMPLATE_ID
      });

      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailPayload,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Contact form: EmailJS success response', {
        status: result?.status,
        text: result?.text,
        response: result
      });

      if (result?.status !== 200) {
        console.error('Contact form: EmailJS non-200 response', result);
        throw new Error(`EmailJS returned an unexpected response: ${result?.status || 'unknown status'}`);
      }

      setStatus('success');
      setFeedback('Message sent — I will get back to you soon.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      console.error('Contact form: EmailJS failure response', {
        status: err?.status,
        text: err?.text,
        message: err?.message,
        error: err
      });
      console.error('Contact form: caught EmailJS error', err);
      setStatus('error');
      setFeedback('Failed to send message. Please check the details and try again.');
    } finally {
      console.log('Contact form: EmailJS submission finished');
    }
  }

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        <motion.div
          className="mx-auto max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neon-300">
              Get in touch
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Let's create something amazing together
            </h2>
            <p className="mt-5 text-lg text-slate-300">
              Have a project in mind? I'd love to hear about it and discuss how we can work together.
            </p>
          </div>

          <motion.div
            className="glassmorphism p-8 sm:p-10 space-y-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6" noValidate>
              <label className="space-y-2">
                <span className="block text-sm font-medium text-slate-200">Name</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none smooth-transition focus:border-neon-400/50 focus:bg-white/10 focus:shadow-glow ${errors.name ? 'ring-1 ring-red-500/60' : ''}`}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <p id="name-error" className="text-xs text-red-400">{errors.name}</p>}
              </label>

              <label className="space-y-2">
                <span className="block text-sm font-medium text-slate-200">Email</span>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none smooth-transition focus:border-neon-400/50 focus:bg-white/10 focus:shadow-glow ${errors.email ? 'ring-1 ring-red-500/60' : ''}`}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p id="email-error" className="text-xs text-red-400">{errors.email}</p>}
              </label>

              <label className="sm:col-span-2 space-y-2">
                <span className="block text-sm font-medium text-slate-200">Subject</span>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  type="text"
                  name="subject"
                  placeholder="Project discussion"
                  className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none smooth-transition focus:border-neon-400/50 focus:bg-white/10 focus:shadow-glow ${errors.subject ? 'ring-1 ring-red-500/60' : ''}`}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <p id="subject-error" className="text-xs text-red-400">{errors.subject}</p>}
              </label>

              <label className="sm:col-span-2 space-y-2">
                <span className="block text-sm font-medium text-slate-200">Message</span>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  name="message"
                  rows="6"
                  placeholder="Tell me about your project..."
                  className={`w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none smooth-transition focus:border-neon-400/50 focus:bg-white/10 focus:shadow-glow resize-none ${errors.message ? 'ring-1 ring-red-500/60' : ''}`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p id="message-error" className="text-xs text-red-400">{errors.message}</p>}
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={`w-full rounded-xl bg-neon-400 px-6 py-4 text-base font-semibold text-black smooth-transition hover:-translate-y-0.5 hover:bg-neon-300 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-neon-400/50 focus:ring-offset-2 focus:ring-offset-primary active:scale-95 ${status === 'loading' ? 'opacity-80 cursor-wait' : ''}`}
                >
                  {status === 'loading' ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>

            <div className="border-t border-white/10 pt-8">
              <p className="text-center text-sm text-slate-400 mb-6">
                Or connect with me on social media
              </p>
              <div className="flex justify-center">
                <SocialLinks />
              </div>
            </div>

            {status === 'success' && (
              <div className="mt-4 rounded-md bg-green-900/40 border border-green-400/20 p-3 text-sm text-green-200">
                {feedback}
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 rounded-md bg-red-900/40 border border-red-400/20 p-3 text-sm text-red-200">
                {feedback}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
