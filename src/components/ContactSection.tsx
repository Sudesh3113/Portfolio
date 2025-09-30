import React from 'react';
import { Mail, MapPin } from 'lucide-react';

interface ContactSectionProps {
  profile: any;
  contactForm: any;
  setContactForm: (form: any) => void;
  formStatus: 'idle' | 'success' | 'error';
  setFormStatus: (status: 'idle' | 'success' | 'error') => void;
  handleContactSubmit: (e: React.FormEvent) => void;
  socialLinks: any[];
  getSocialIcon: (iconName: string) => React.ElementType;
}

const ContactSection: React.FC<ContactSectionProps> = ({ profile, contactForm, setContactForm, formStatus, setFormStatus, handleContactSubmit, socialLinks, getSocialIcon }) => (
  <section id="contact" className="py-20 px-4 relative z-10">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        Get In Touch
      </h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
          <p className="text-slate-300 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            Feel free to reach out!
          </p>
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg hover:border-cyan-400 transition-colors"
            >
              <Mail className="w-6 h-6 text-cyan-400" />
              <div>
                <div className="text-sm text-slate-400">Email</div>
                <div className="text-white">{profile.email}</div>
              </div>
            </a>
            <div className="flex items-center gap-4 p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg">
              <MapPin className="w-6 h-6 text-cyan-400" />
              <div>
                <div className="text-sm text-slate-400">Location</div>
                <div className="text-white">{profile.location}</div>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              {socialLinks.map((link) => {
                const Icon = getSocialIcon(link.icon);
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg hover:bg-slate-700 hover:border-cyan-400 transition-all duration-300 transform hover:scale-110"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
                className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>
            <button
              type="submit"
              className={`w-full px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${formStatus === 'success' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/50'}`}
            >
              {formStatus === 'success' ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
