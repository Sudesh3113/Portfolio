import React from 'react';
import { Download } from 'lucide-react';

interface ProfileSectionProps {
  profile: any;
  editMode: boolean;
  setProfile: (profile: any) => void;
  socialLinks: any[];
  getSocialIcon: (iconName: string) => React.ElementType;
  scrollToSection: (id: string) => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ profile, editMode, setProfile, socialLinks, getSocialIcon, scrollToSection }) => (
  <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 px-4">
    <div className="max-w-7xl mx-auto w-full text-center relative z-10">
      <div className="mb-8 inline-block">
        {editMode ? (
          <div className="space-y-2">
            <input
              type="text"
              value={profile.photoUrl}
              onChange={(e) => setProfile({ ...profile, photoUrl: e.target.value })}
              placeholder="Photo URL"
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
            />
            <img
              src={profile.photoUrl || 'https://via.placeholder.com/150'}
              alt={profile.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-cyan-400 shadow-2xl shadow-cyan-500/50"
            />
          </div>
        ) : (
          <img
            src={profile.photoUrl || 'https://via.placeholder.com/150'}
            alt={profile.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-cyan-400 shadow-2xl shadow-cyan-500/50 mx-auto"
          />
        )}
      </div>
      <h1 className="text-5xl sm:text-7xl font-bold mb-6">
        {editMode ? (
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-center"
          />
        ) : (
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
            {profile.name}
          </span>
        )}
      </h1>
      <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-slate-200">
        {editMode ? (
          <input
            type="text"
            value={profile.title}
            onChange={(e) => setProfile({ ...profile, title: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-center"
          />
        ) : (
          profile.title
        )}
      </h2>
      <p className="text-lg sm:text-xl text-cyan-300 mb-6">
        {editMode ? (
          <input
            type="text"
            value={profile.subtitle}
            onChange={(e) => setProfile({ ...profile, subtitle: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-center"
          />
        ) : (
          profile.subtitle
        )}
      </p>
      <p className="text-slate-300 max-w-2xl mx-auto mb-12">
        {editMode ? (
          <input
            type="text"
            value={profile.tagline}
            onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-center"
          />
        ) : (
          profile.tagline
        )}
      </p>
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button
          onClick={() => scrollToSection('contact')}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
        >
          Get In Touch
        </button>
        <button
          onClick={() => scrollToSection('skills')}
          className="px-8 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg font-semibold hover:bg-slate-700 transition-all duration-300"
        >
          View Skills
        </button>
        {editMode && (
          <input
            type="text"
            value={profile.resumeUrl}
            onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
            placeholder="Resume URL"
            className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg"
          />
        )}
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            download
            className="px-8 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg font-semibold hover:bg-slate-700 transition-all duration-300 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        )}
      </div>
      <div className="flex justify-center gap-4">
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
              <Icon className="w-5 h-5" />
            </a>
          );
        })}
      </div>
    </div>
    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
        <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2"></div>
      </div>
    </div>
  </section>
);

export default ProfileSection;
