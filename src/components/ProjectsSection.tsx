import React from 'react';
import { Plus, Trash2, ExternalLink, Github, Rocket } from 'lucide-react';

interface ProjectsSectionProps {
  projects: any[];
  editMode: boolean;
  addProject: () => void;
  updateProject: (id: string, updates: any) => void;
  deleteProject: (id: string) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, editMode, addProject, updateProject, deleteProject }) => (
  <section id="projects" className="py-20 px-4 relative z-10">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        Featured Projects
      </h2>
      {editMode && (
        <div className="flex justify-center mb-8">
          <button
            onClick={addProject}
            className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Project
          </button>
        </div>
      )}
      {projects.length === 0 ? (
        <div className="text-center py-20">
          <Rocket className="w-20 h-20 mx-auto mb-6 text-cyan-400 opacity-50" />
          <h3 className="text-2xl font-semibold text-slate-300 mb-4">Amazing Projects Coming Soon!</h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Currently crafting innovative solutions with MERN Stack, Python FastAPI, and other modern technologies.
            Check back soon to see my latest work!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 ${editMode ? 'ring-2 ring-cyan-500/50' : ''}`}
            >
              {editMode && (
                <button
                  onClick={() => deleteProject(project.id)}
                  className="absolute top-2 right-2 z-10 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="relative h-48 overflow-hidden bg-slate-800">
                {editMode ? (
                  <div className="p-4 space-y-2">
                    <input
                      type="text"
                      value={project.thumbnailUrl}
                      onChange={(e) => updateProject(project.id, { thumbnailUrl: e.target.value })}
                      placeholder="Thumbnail URL"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                    />
                  </div>
                ) : null}
                <img
                  src={project.thumbnailUrl || 'https://via.placeholder.com/400x300?text=Project'}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                {editMode ? (
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(project.id, { title: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg font-semibold"
                  />
                ) : (
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                )}
                {editMode ? (
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, { description: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm min-h-[80px]"
                  />
                ) : (
                  <p className="text-slate-400 text-sm">{project.description}</p>
                )}
                {editMode ? (
                  <input
                    type="text"
                    value={project.techStack.join(', ')}
                    onChange={(e) => updateProject(project.id, { techStack: e.target.value.split(',').map((s: string) => s.trim()) })}
                    placeholder="Tech stack (comma separated)"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-slate-700/50 border border-slate-600 rounded-full text-xs text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-4 pt-4">
                  {editMode ? (
                    <>
                      <input
                        type="text"
                        value={project.liveUrl}
                        onChange={(e) => updateProject(project.id, { liveUrl: e.target.value })}
                        placeholder="Live URL"
                        className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                      />
                      <input
                        type="text"
                        value={project.githubUrl}
                        onChange={(e) => updateProject(project.id, { githubUrl: e.target.value })}
                        placeholder="GitHub URL"
                        className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm"
                      />
                    </>
                  ) : (
                    <>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-sm font-medium transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default ProjectsSection;
