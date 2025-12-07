import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    feasibility: '',
    resources: '',
    timeline: '',
    risks: ''
  });

  // Load projects from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('projects');
    if (saved) setProjects(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = {
      id: Date.now(),
      ...formData,
      status: 'planned',
      createdAt: new Date()
    };
    setProjects([...projects, newProject]);
    setFormData({ name: '', description: '', feasibility: '', resources: '', timeline: '', risks: '' });
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const deleteProject = (id) => {
    if (window.confirm('Delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Project Reality Check</h1>
        <button onClick={() => setShowForm(true)} className="add-btn">
          + Add Project
        </button>
      </header>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>New Project Assessment</h2>
            <form onSubmit={handleSubmit}>
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Project Name" required />
              <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
              <textarea name="feasibility" value={formData.feasibility} onChange={handleChange} placeholder="Feasibility" />
              <textarea name="resources" value={formData.resources} onChange={handleChange} placeholder="Resources" />
              <input name="timeline" value={formData.timeline} onChange={handleChange} placeholder="Timeline" />
              <textarea name="risks" value={formData.risks} onChange={handleChange} placeholder="Risks" />
              <div className="form-actions">
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.feasibility && <p><strong>Feasibility:</strong> {project.feasibility}</p>}
            {project.resources && <p><strong>Resources:</strong> {project.resources}</p>}
            {project.timeline && <p><strong>Timeline:</strong> {project.timeline}</p>}
            {project.risks && <p><strong>Risks:</strong> {project.risks}</p>}
            <button onClick={() => deleteProject(project.id)} className="delete-btn">
              Delete
            </button>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="empty-state">
          <h3>No projects yet</h3>
          <p>Click "Add Project" to get started!</p>
        </div>
      )}
    </div>
  );
}

export default App;