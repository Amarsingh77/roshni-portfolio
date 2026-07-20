import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: false, message: '' });

    // Read environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Graceful fallback for local development if keys are not defined
      console.log('EmailJS variables missing. Form submission fallback data:', formData);
      
      setTimeout(() => {
        setFormStatus({
          submitting: false,
          success: true,
          error: false,
          message: 'Demo mode: Form submitted successfully! (Note: Connect EmailJS variables for real delivery).'
        });
        setFormData({ user_name: '', user_email: '', subject: '', message: '' });
      }, 1000);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setFormStatus({
          submitting: false,
          success: true,
          error: false,
          message: 'Message sent successfully! Roshni will get back to you soon.'
        });
        setFormData({ user_name: '', user_email: '', subject: '', message: '' });
      }, (error) => {
        console.error('EmailJS Error:', error);
        setFormStatus({
          submitting: false,
          success: false,
          error: true,
          message: 'Failed to send message. Please try again or email directly.'
        });
      });
  };

  return (
    <div className="pt-24 md:pt-32 pb-16 min-h-screen">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Page Title */}
        <div className="text-left mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-txt-main">Get in Touch</h1>
          <p className="text-base text-txt-muted mt-2 max-w-xl">
            Let's discuss dashboards, consulting contracts, or full-time opportunities. Drop a message below.
          </p>
          <div className="h-1 w-12 bg-brand mt-4 rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Form Section */}
          <div className="lg:col-span-7 text-left border border-border-main bg-bg-card rounded-xl p-6 md:p-8 shadow-premium">
            <h2 className="text-2xl font-bold text-txt-main mb-6 flex items-center">
              <MessageSquare className="h-5 w-5 text-brand mr-2" />
              <span>Let's Work Together</span>
            </h2>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name field */}
              <div>
                <label htmlFor="user_name" className="block text-xs font-bold text-txt-main uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  required
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full bg-bg-main border border-border-main text-txt-main rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors"
                />
              </div>

              {/* Email field */}
              <div>
                <label htmlFor="user_email" className="block text-xs font-bold text-txt-main uppercase tracking-wider mb-2">Email Address</label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  required
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="e.g. john@company.com"
                  className="w-full bg-bg-main border border-border-main text-txt-main rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors"
                />
              </div>

              {/* Subject field */}
              <div>
                <label htmlFor="subject" className="block text-xs font-bold text-txt-main uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Data Analyst Opportunity"
                  className="w-full bg-bg-main border border-border-main text-txt-main rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors"
                />
              </div>

              {/* Message field */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-txt-main uppercase tracking-wider mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or job opening..."
                  className="w-full bg-bg-main border border-border-main text-txt-main rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors resize-y"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formStatus.submitting}
                className="w-full inline-flex items-center justify-center space-x-2 rounded-lg bg-brand text-bg-main py-3 text-sm font-semibold hover:bg-brand-hover transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formStatus.submitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            {/* Alert Notifications */}
            {formStatus.success && (
              <div className="mt-4 flex items-start space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-lg text-sm">
                <Check className="h-5 w-5 shrink-0" />
                <span>{formStatus.message}</span>
              </div>
            )}
            {formStatus.error && (
              <div className="mt-4 flex items-start space-x-2 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 p-4 rounded-lg text-sm">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{formStatus.message}</span>
              </div>
            )}
          </div>

          {/* Contact Details Sidebar */}
          <div className="lg:col-span-5 text-left space-y-8">
            
            {/* Info Cards */}
            <div className="border border-border-main bg-bg-card rounded-xl p-6 md:p-8 shadow-premium space-y-6">
              <h2 className="text-xl font-bold text-txt-main mb-2">Connect Directly</h2>

              <div className="flex items-start space-x-4">
                <div className="p-2 rounded-lg border border-border-main bg-bg-main text-brand">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-txt-muted uppercase tracking-wider block">Email Address</span>
                  <a href="mailto:roshnirathor@gmail.com" className="text-sm font-semibold text-txt-main hover:text-brand transition-colors">
                    roshnirathor@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 rounded-lg border border-border-main bg-bg-main text-brand">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-txt-muted uppercase tracking-wider block">Phone Number</span>
                  <a href="tel:+919876543210" className="text-sm font-semibold text-txt-main hover:text-brand transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 rounded-lg border border-border-main bg-bg-main text-brand">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-txt-muted uppercase tracking-wider block">Location</span>
                  <span className="text-sm font-semibold text-txt-main">
                    New Delhi, India
                  </span>
                </div>
              </div>
            </div>

            {/* Premium Stylized Map Section */}
            <div className="border border-border-main bg-bg-card rounded-xl p-6 shadow-premium relative overflow-hidden h-64 flex flex-col justify-between">
              <div className="absolute inset-0 grid-bg opacity-10" />
              <div className="z-10 flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono text-brand uppercase tracking-widest font-semibold">GEOGRAPHIC SECTOR</span>
                  <h3 className="font-bold text-txt-main text-base mt-1">NCT Delhi Coordinate Node</h3>
                </div>
                <span className="text-[10px] font-mono border border-border-main bg-bg-main text-txt-muted px-2 py-0.5 rounded">
                  28.6139° N, 77.2090° E
                </span>
              </div>
              
              {/* Premium Abstract Map Graphic */}
              <div className="h-32 w-full flex items-center justify-center relative">
                {/* Radial pulse animation */}
                <div className="absolute h-10 w-10 bg-brand/10 border border-brand/40 rounded-full animate-ping" />
                <div className="absolute h-5 w-5 bg-brand border-2 border-bg-card rounded-full z-10 shadow-lg" />
                
                {/* Visual coordinate lines */}
                <svg className="w-full h-full opacity-30 text-border-main stroke-current" strokeWidth="1" fill="none">
                  <line x1="0" y1="50%" x2="100%" y2="50%" />
                  <line x1="50%" y1="0" x2="50%" y2="100%" />
                  <circle cx="50%" cy="50%" r="40" strokeDasharray="3 3" />
                  <circle cx="50%" cy="50%" r="20" />
                </svg>
              </div>
              
              <div className="z-10 text-[11px] text-txt-muted">
                Available for local on-site consultation or global remote collaboration.
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
