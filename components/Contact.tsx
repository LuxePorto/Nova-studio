import React, { useState } from 'react';
import { InstagramIcon, LinkedInIcon, XIcon } from './Icons';

type FormState = 'idle' | 'sending' | 'success' | 'error';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', service: 'not-selected', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || formData.service === 'not-selected') {
      alert('Please fill out all fields and select a service.');
      return;
    }
    setFormState('sending');
    // Simulate API call
    setTimeout(() => {
      // Simulate a random success or error
      if (Math.random() > 0.2) {
        setFormState('success');
        setFormData({ name: '', email: '', service: 'not-selected', message: '' });
      } else {
        setFormState('error');
      }
      setTimeout(() => setFormState('idle'), 5000); // Reset form state after 5 seconds
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mx-auto scroll-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-serif text-dark">Have a project in mind?</h2>
          <p className="mt-6 text-lg md:text-xl text-secondary max-w-3xl mx-auto">Tell us about it. We’d love to hear from you and see how we can help bring your ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto my-16 text-center md:text-left scroll-fade-in-up" style={{ transitionDelay: '100ms' }}>
          <div>
              <h3 className="font-serif text-2xl text-dark mb-4">Get in touch directly</h3>
              <p className="text-secondary text-lg mb-2">
                  Have a question or want to work together?
              </p>
              <a href="mailto:hello@novastudio.com" className="text-accent text-lg font-semibold hover:underline">hello@novastudio.com</a>
          </div>
          <div>
              <h3 className="font-serif text-2xl text-dark mb-4">Follow us</h3>
              <address className="not-italic text-secondary text-lg mb-4">
                  123 Purpose Lane<br/>Social Good City, 10101
              </address>
              <div className="flex space-x-4 text-secondary justify-center md:justify-start">
                  <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors"><InstagramIcon /></a>
                  <a href="#" aria-label="LinkedIn" className="hover:text-accent transition-colors"><LinkedInIcon /></a>
                  <a href="#" aria-label="X / Twitter" className="hover:text-accent transition-colors"><XIcon /></a>
              </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto scroll-fade-in-up" style={{ transitionDelay: '200ms' }}>
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-secondary mb-2 font-medium">Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="bg-white border border-border rounded-md px-4 py-3 text-dark text-lg focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/30 transition-all" />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-secondary mb-2 font-medium">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="bg-white border border-border rounded-md px-4 py-3 text-dark text-lg focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/30 transition-all" />
                </div>
            </div>

            <div className="flex flex-col">
                <label htmlFor="service" className="text-secondary mb-2 font-medium">Service of Interest</label>
                <select id="service" name="service" value={formData.service} onChange={handleChange} required className="bg-white border border-border rounded-md px-4 py-3 text-dark text-lg focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/30 transition-all appearance-none bg-no-repeat bg-right-4" style={{backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundSize: '1.5em 1.5em'}}>
                    <option value="not-selected" disabled>Select a service...</option>
                    <option value="strategy">Social Media Strategy</option>
                    <option value="content">Content Creation</option>
                    <option value="management">Community Management</option>
                    <option value="full-service">Full Service Package</option>
                    <option value="other">Other</option>
                </select>
            </div>
            
            <div className="flex flex-col">
              <label htmlFor="message" className="text-secondary mb-2 font-medium">Message</label>
              <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required className="bg-white border border-border rounded-md px-4 py-3 text-dark text-lg focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/30 transition-all"></textarea>
            </div>
            <div className="text-center">
              <button type="submit" disabled={formState === 'sending'} className="px-10 py-4 bg-accent text-white font-semibold rounded-full transition-all duration-300 hover:bg-violet-600 active:bg-violet-700 hover:scale-105 active:scale-95 text-lg disabled:bg-gray-400 disabled:scale-100">
                {formState === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        </form>
        <div className="mt-8 h-8 text-center">
            {formState === 'success' && <p className="text-green-600 text-lg">Thank you! Your message has been sent successfully.</p>}
            {formState === 'error' && <p className="text-red-600 text-lg">Oops! Something went wrong. Please try again.</p>}
        </div>
      </div>
    </section>
  );
};

export default Contact;