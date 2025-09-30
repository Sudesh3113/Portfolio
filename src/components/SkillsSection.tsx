import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface SkillsSectionProps {
  skills: any[];
  editMode: boolean;
  addSkill: () => void;
  updateSkill: (id: string, updates: any) => void;
  deleteSkill: (id: string) => void;
  getProficiencyColor: (proficiency: string) => string;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, editMode, addSkill, updateSkill, deleteSkill, getProficiencyColor }) => (
  <section id="skills" className="py-20 px-4 relative z-10">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        Technical Skills
      </h2>
      {editMode && (
        <div className="flex justify-center mb-8">
          <button
            onClick={addSkill}
            className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Skill
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 ${editMode ? 'ring-2 ring-cyan-500/50' : ''}`}
          >
            {editMode && (
              <button
                onClick={() => deleteSkill(skill.id)}
                className="absolute top-2 right-2 p-1 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <div className="flex flex-col items-center text-center space-y-4">
              {editMode ? (
                <div className="w-full space-y-2">
                  <input
                    type="text"
                    value={skill.imageUrl}
                    onChange={(e) => updateSkill(skill.id, { imageUrl: e.target.value })}
                    placeholder="Image URL"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                  />
                  <img
                    src={skill.imageUrl || 'https://via.placeholder.com/64'}
                    alt={skill.name}
                    className="w-16 h-16 mx-auto object-contain"
                  />
                </div>
              ) : (
                <img
                  src={skill.imageUrl || 'https://via.placeholder.com/64'}
                  alt={skill.name}
                  className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300"
                />
              )}
              {editMode ? (
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-center font-semibold"
                />
              ) : (
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
              )}
              {editMode ? (
                <select
                  value={skill.proficiency}
                  onChange={(e) => updateSkill(skill.id, { proficiency: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                >
                  <option value="Expert">Expert</option>
                  <option value="Proficient">Proficient</option>
                  <option value="Familiar">Familiar</option>
                </select>
              ) : (
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getProficiencyColor(skill.proficiency)}`}
                >
                  {skill.proficiency}
                </span>
              )}
              {editMode ? (
                <textarea
                  value={skill.description}
                  onChange={(e) => updateSkill(skill.id, { description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm min-h-[60px]"
                />
              ) : (
                <p className="text-slate-400 text-sm">{skill.description}</p>
              )}
              {editMode && (
                <input
                  type="text"
                  value={skill.category}
                  onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                  placeholder="Category"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
