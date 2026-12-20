import { useState } from 'react';
import {
  AlertCircle,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(formData) {
  const errors = {};
  if (!formData.name.trim()) errors.name = 'Please enter your name.';
  if (!formData.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!formData.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!formData.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Vikas,\n\n${formData.message}\n\nFrom: ${formData.name} (${formData.email})`
  )}`;

  const inputBaseClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40';

  const getFieldClass = (fieldName) =>
    `${inputBaseClass} ${
      errors[fieldName]
        ? 'border-rose-500/70'
        : 'border-slate-300 dark:border-slate-800 focus:border-blue-500'
    }`;

  return (
    <section
      id="contact"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/60 bg-white/50 dark:bg-slate-950/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Contact"
          title="Get In Touch"
          subtitle="Feel free to reach out for entry-level DevOps, Cloud, or Linux opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 hover:border-blue-500/40 transition-colors"
            >
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 break-all">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 hover:border-purple-500/40 transition-colors"
            >
              <div className="p-3 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Phone
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800">
              <div className="p-3 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900 dark:border-slate-800 hover:border-blue-500/50 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                LinkedIn
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900 dark:border-slate-800 hover:border-purple-500/50 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors"
              >
                <Github className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm dark:shadow-none dark:bg-slate-900/70 dark:border-slate-800 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={getFieldClass('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={getFieldClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity / Inquiry"
                  className={getFieldClass('subject')}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`${getFieldClass('message')} resize-none`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-sm text-slate-800 dark:text-slate-200 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Form validated!</strong> Because this is a
                      frontend-only portfolio with no backend email service
                      configured, your message was <strong>not</strong> sent
                      automatically. Please use the button below to open your
                      email client with this message pre-filled.
                    </p>
                  </div>
                  <a
                    href={mailtoLink}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open in Email Client
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-blue-900/20 dark:shadow-blue-900/25 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
