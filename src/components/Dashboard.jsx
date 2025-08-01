import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Plus, Camera, Calendar, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user, getUserProjects, createProject } = useUser();
  const [projects, setProjects] = useState([]);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectForm, setNewProjectForm] = useState({
    name: '',
    roomType: 'living-room',
    stylePreference: 'modern',
    budget: 'moderate'
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    setProjects(getUserProjects());
  }, [user, navigate, getUserProjects]);

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjectForm.name.trim()) return;

    const project = createProject({
      name: newProjectForm.name,
      style_preferences: {
        roomType: newProjectForm.roomType,
        style: newProjectForm.stylePreference,
        budget: newProjectForm.budget
      }
    });

    setNewProjectForm({ name: '', roomType: 'living-room', stylePreference: 'modern', budget: 'moderate' });
    setShowNewProject(false);
    navigate(`/project/${project.id}`);
  };

  if (!user) {
    return null;
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', color: 'white', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>
              Welcome back, {user.name}!
            </h1>
            <p style={{ opacity: 0.8, fontSize: '18px' }}>
              Subscription: {user.subscription_plan.charAt(0).toUpperCase() + user.subscription_plan.slice(1)}
            </p>
          </div>
          <button
            onClick={() => setShowNewProject(true)}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Plus size={20} />
            New Project
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="card text-center" style={{ padding: '64px', margin: '40px auto', maxWidth: '600px' }}>
            <Camera size={64} color="#667eea" style={{ margin: '0 auto 24px' }} />
            <h2 style={{ marginBottom: '16px', color: '#333' }}>No projects yet</h2>
            <p style={{ color: '#666', marginBottom: '32px' }}>
              Start your first room transformation by creating a new project. Upload photos of your space and let our AI work its magic!
            </p>
            <button
              onClick={() => setShowNewProject(true)}
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <Plus size={20} />
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-3">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <h3 style={{ color: '#333', margin: 0 }}>{project.name}</h3>
                    <ArrowRight size={20} color="#667eea" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: '#666' }}>
                    <Calendar size={16} />
                    <span>{new Date(project.created_at).toLocaleDateString()}</span>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    {project.room_photos.length > 0 && (
                      <div style={{
                        width: '100%',
                        height: '120px',
                        background: '#f0f0f0',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '12px'
                      }}>
                        <img
                          src={project.room_photos[0]}
                          alt="Room preview"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            borderRadius: '8px'
                          }}
                        />
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
                    <span style={{
                      padding: '4px 8px',
                      background: '#e3f2fd',
                      color: '#1976d2',
                      borderRadius: '4px'
                    }}>
                      {project.style_preferences.roomType || 'Room'}
                    </span>
                    <span style={{
                      padding: '4px 8px',
                      background: '#f3e5f5',
                      color: '#7b1fa2',
                      borderRadius: '4px'
                    }}>
                      {project.style_preferences.style || 'Style'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-3" style={{ marginTop: '40px' }}>
          <div className="card text-center">
            <h3 style={{ color: '#667eea', fontSize: '32px', marginBottom: '8px' }}>
              {projects.length}
            </h3>
            <p style={{ color: '#666' }}>Total Projects</p>
          </div>
          <div className="card text-center">
            <h3 style={{ color: '#667eea', fontSize: '32px', marginBottom: '8px' }}>
              {projects.filter(p => p.design_recommendations.length > 0).length}
            </h3>
            <p style={{ color: '#666' }}>Analyzed Rooms</p>
          </div>
          <div className="card text-center">
            <h3 style={{ color: '#667eea', fontSize: '32px', marginBottom: '8px' }}>
              {user.subscription_plan}
            </h3>
            <p style={{ color: '#666' }}>Current Plan</p>
          </div>
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProject && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div className="card" style={{ width: '500px', margin: '20px' }}>
            <h2 style={{ marginBottom: '24px' }}>Create New Project</h2>
            <form onSubmit={handleCreateProject}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Project Name
                </label>
                <input
                  type="text"
                  value={newProjectForm.name}
                  onChange={(e) => setNewProjectForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Living Room Makeover"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Room Type
                </label>
                <select
                  value={newProjectForm.roomType}
                  onChange={(e) => setNewProjectForm(prev => ({ ...prev, roomType: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                >
                  <option value="living-room">Living Room</option>
                  <option value="bedroom">Bedroom</option>
                  <option value="kitchen">Kitchen</option>
                  <option value="dining-room">Dining Room</option>
                  <option value="office">Office</option>
                  <option value="bathroom">Bathroom</option>
                </select>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Style Preference
                </label>
                <select
                  value={newProjectForm.stylePreference}
                  onChange={(e) => setNewProjectForm(prev => ({ ...prev, stylePreference: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                >
                  <option value="modern">Modern</option>
                  <option value="contemporary">Contemporary</option>
                  <option value="traditional">Traditional</option>
                  <option value="scandinavian">Scandinavian</option>
                  <option value="industrial">Industrial</option>
                  <option value="bohemian">Bohemian</option>
                  <option value="minimalist">Minimalist</option>
                </select>
              </div>
              <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                  Budget Range
                </label>
                <select
                  value={newProjectForm.budget}
                  onChange={(e) => setNewProjectForm(prev => ({ ...prev, budget: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                >
                  <option value="budget">Budget ($500-$1,500)</option>
                  <option value="moderate">Moderate ($1,500-$3,500)</option>
                  <option value="premium">Premium ($3,500-$7,500)</option>
                  <option value="luxury">Luxury ($7,500+)</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Create Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewProject(false)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;