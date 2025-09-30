import React from 'react';
import { Mail, MapPin } from 'lucide-react';

interface AboutSectionProps {
  profile: any;
  editMode: boolean;
  setProfile: (profile: any) => void;
}

const AboutSection: React.FC<AboutSectionProps> = ({ profile, editMode, setProfile }) => (
  <section id="about" className="py-20 px-4 relative z-10">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        About Me
      </h2>
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          {editMode ? (
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg min-h-[200px]"
            />
          ) : (
            <p className="text-slate-300 leading-relaxed text-lg">{profile.bio}</p>
          )}
          <div className="flex items-center gap-2 text-slate-400">
            <MapPin className="w-5 h-5" />
            {editMode ? (
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg"
              />
            ) : (
              <span>{profile.location}</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Mail className="w-5 h-5" />
            {editMode ? (
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg"
              />
            ) : (
              <a href={`mailto:${profile.email}`} className="hover:text-cyan-400 transition-colors">
                {profile.email}
              </a>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
            <span className="w-12 h-12 mx-auto mb-4 text-cyan-400">💻</span>
            <h3 className="text-2xl font-bold text-cyan-400 mb-2">MERN Stack</h3>
            <p className="text-slate-400">Expert Level</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
            <span className="w-12 h-12 mx-auto mb-4 text-pink-400">🚀</span>
            <h3 className="text-2xl font-bold text-pink-400 mb-2">FastAPI</h3>
            <p className="text-slate-400">Proficient</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
            <span className="w-12 h-12 mx-auto mb-4 text-emerald-400">🏆</span>
            <h3 className="text-2xl font-bold text-emerald-400 mb-2">Backend</h3>
            <p className="text-slate-400">Specialist</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-sm border border-slate-700 rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
            <span className="w-12 h-12 mx-auto mb-4 text-amber-400">👨‍💻</span>
            <h3 className="text-2xl font-bold text-amber-400 mb-2">Full Stack</h3>
            <p className="text-slate-400">Developer</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
