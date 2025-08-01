import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { analyzeRoomImage, generateFurniturePackage } from '../services/aiService';
import { Upload, Camera, Lightbulb, Package, ArrowLeft, Download } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, getProjectById, updateProject } = useUser();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [generatingPackage, setGeneratingPackage] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    const foundProject = getProjectById(id);
    if (!foundProject) {
      navigate('/dashboard');
      return;
    }

    setProject(foundProject);
  }, [id, user, navigate, getProjectById]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target.result;
        const updatedPhotos = [...(project.room_photos || []), imageUrl];
        
        const updatedProject = {
          ...project,
          room_photos: updatedPhotos
        };
        
        updateProject(id, { room_photos: updatedPhotos });
        setProject(updatedProject);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError('Failed to upload image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeRoom = async () => {
    if (!project.room_photos || project.room_photos.length === 0) {
      setError('Please upload at least one room photo first.');
      return;
    }

    setAnalyzing(true);
    setError('');

    try {
      const analysis = await analyzeRoomImage(
        project.room_photos[0],
        {
          roomType: project.style_preferences.roomType,
          budget: project.style_preferences.budget,
          stylePreference: project.style_preferences.style
        }
      );

      const recommendation = {
        id: Date.now().toString(),
        layout_suggestion: analysis.analysis,
        furniture_recommendations: analysis.recommendations,
        cost_estimate: analysis.cost_estimate,
        created_at: new Date().toISOString()
      };

      const updatedRecommendations = [...(project.design_recommendations || []), recommendation];
      updateProject(id, { design_recommendations: updatedRecommendations });
      
      setProject(prev => ({
        ...prev,
        design_recommendations: updatedRecommendations
      }));
    } catch (err) {
      setError(err.message || 'Failed to analyze room. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGeneratePackage = async () => {
    if (!project.design_recommendations || project.design_recommendations.length === 0) {
      setError('Please analyze the room first to generate furniture packages.');
      return;
    }

    setGeneratingPackage(true);
    setError('');

    try {
      const latestAnalysis = project.design_recommendations[project.design_recommendations.length - 1];
      const furniturePackage = await generateFurniturePackage(
        latestAnalysis,
        project.style_preferences.budget,
        project.style_preferences.style
      );

      const packageData = {
        id: Date.now().toString(),
        ...furniturePackage,
        created_at: new Date().toISOString()
      };

      const updatedPackages = [...(project.furniture_packages || []), packageData];
      updateProject(id, { furniture_packages: updatedPackages });
      
      setProject(prev => ({
        ...prev,
        furniture_packages: updatedPackages
      }));
    } catch (err) {
      setError(err.message || 'Failed to generate furniture package. Please try again.');
    } finally {
      setGeneratingPackage(false);
    }
  };

  if (!project) {
    return (
      <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading"></div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', color: 'white', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn btn-secondary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <ArrowLeft size={20} />
            Back to Dashboard
          </button>
          <h1 style={{ fontSize: '32px', margin: 0 }}>{project.name}</h1>
        </div>

        {error && (
          <div className="error" style={{ marginBottom: '24px' }}>
            {error}
          </div>
        )}

        {/* Photo Upload Section */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <Camera size={24} />
            Room Photos
          </h2>
          
          {project.room_photos && project.room_photos.length > 0 ? (
            <div>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '24px'
              }}>
                {project.room_photos.map((photo, index) => (
                  <div key={index} style={{
                    background: '#f0f0f0',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    aspectRatio: '4/3'
                  }}>
                    <img
                      src={photo}
                      alt={`Room ${index + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
              
              <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
                <Upload size={20} style={{ marginRight: '8px' }} />
                Add More Photos
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  disabled={loading}
                />
              </label>
            </div>
          ) : (
            <div>
              <div className="upload-area" style={{ marginBottom: '20px' }}>
                <Upload size={48} color="#ccc" style={{ marginBottom: '16px' }} />
                <p>Drag and drop room photos here, or click to select</p>
                <label className="btn btn-primary" style={{ marginTop: '16px', cursor: 'pointer' }}>
                  Choose Photos
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                    disabled={loading}
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* AI Analysis Section */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <Lightbulb size={24} />
            AI Room Analysis
          </h2>

          {project.room_photos && project.room_photos.length > 0 ? (
            <button
              onClick={handleAnalyzeRoom}
              disabled={analyzing}
              className="btn btn-primary"
              style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              {analyzing ? (
                <>
                  <div className="loading"></div>
                  Analyzing Room...
                </>
              ) : (
                <>
                  <Lightbulb size={20} />
                  Analyze Room
                </>
              )}
            </button>
          ) : (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              Upload room photos to enable AI analysis
            </p>
          )}

          {project.design_recommendations && project.design_recommendations.length > 0 && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Design Recommendations</h3>
              {project.design_recommendations.map((recommendation, index) => (
                <div key={recommendation.id} style={{
                  background: '#f8f9fa',
                  padding: '20px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  color: '#333'
                }}>
                  <div style={{ marginBottom: '12px' }}>
                    <strong>Room Analysis:</strong>
                    <p style={{ marginTop: '8px' }}>{recommendation.layout_suggestion}</p>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <strong>Design Recommendations:</strong>
                    <p style={{ marginTop: '8px' }}>{recommendation.furniture_recommendations}</p>
                  </div>
                  <div>
                    <strong>Estimated Cost:</strong>
                    <span style={{ marginLeft: '8px', color: '#667eea', fontWeight: 'bold' }}>
                      {recommendation.cost_estimate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Furniture Packages Section */}
        <div className="card">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <Package size={24} />
            Furniture Packages
          </h2>

          {project.design_recommendations && project.design_recommendations.length > 0 ? (
            <button
              onClick={handleGeneratePackage}
              disabled={generatingPackage}
              className="btn btn-primary"
              style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              {generatingPackage ? (
                <>
                  <div className="loading"></div>
                  Generating Package...
                </>
              ) : (
                <>
                  <Package size={20} />
                  Generate Furniture Package
                </>
              )}
            </button>
          ) : (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              Complete room analysis to generate furniture packages
            </p>
          )}

          {project.furniture_packages && project.furniture_packages.length > 0 && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Available Packages</h3>
              {project.furniture_packages.map((pkg, index) => (
                <div key={pkg.id} style={{
                  background: '#f8f9fa',
                  padding: '24px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  color: '#333'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                    <h4 style={{ margin: 0 }}>{pkg.name}</h4>
                    <span style={{
                      background: '#667eea',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '16px',
                      fontWeight: 'bold'
                    }}>
                      {pkg.total_cost}
                    </span>
                  </div>
                  
                  <div style={{ marginBottom: '16px' }}>
                    <strong>Package Items:</strong>
                    <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                      {pkg.items.map((item, itemIndex) => (
                        <li key={itemIndex} style={{ marginBottom: '4px' }}>
                          <strong>{item.name}</strong> - {item.description} 
                          {item.cost && <span style={{ color: '#667eea', marginLeft: '8px' }}>({item.cost})</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '14px' }}>
                    <div>
                      <strong>Delivery Time:</strong> {pkg.delivery_time}
                    </div>
                    <div>
                      <strong>Installation:</strong> {pkg.installation_notes}
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
                    <button className="btn btn-primary">
                      Select Package
                    </button>
                    <button className="btn btn-secondary">
                      Customize
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;