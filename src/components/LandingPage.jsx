import { Link } from 'react-router-dom';
import { Camera, Lightbulb, Package, Wrench, Star, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Camera size={48} />,
      title: "Automated Room Scanning",
      description: "Instantly analyze room photos to identify layout, dimensions, and problem areas using AI."
    },
    {
      icon: <Lightbulb size={48} />,
      title: "Personalized Design Solutions",
      description: "Get tailored furniture and layout recommendations to optimize any space."
    },
    {
      icon: <Package size={48} />,
      title: "Curated Furniture Packages",
      description: "Access pre-selected furniture kits tailored to your room size and style preferences."
    },
    {
      icon: <Wrench size={48} />,
      title: "Room Makeover Services",
      description: "Enjoy a full-service room transformation including design, sourcing, and installation."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "RoomRevo transformed my tiny studio into a beautiful, functional space. The AI recommendations were spot-on!",
      rating: 5
    },
    {
      name: "Mike Chen",
      text: "I saved weeks of furniture hunting with their curated packages. Everything fit perfectly and looks amazing.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      text: "The room scanning feature is incredible. It understood my space better than I did!",
      rating: 5
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        padding: '80px 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '24px',
            lineHeight: '1.2'
          }}>
            Transform Your Living Spaces with AI
          </h1>
          <p style={{
            fontSize: '20px',
            marginBottom: '40px',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Effortlessly transform your living spaces with AI-powered design and furniture recommendations. 
            Turn any room into your perfect sanctuary.
          </p>
          <Link to="/dashboard" className="btn btn-primary" style={{
            fontSize: '18px',
            padding: '16px 32px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            Start Your Transformation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '80px 0',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '36px',
            textAlign: 'center',
            marginBottom: '64px',
            color: 'white'
          }}>
            Powerful Features for Perfect Spaces
          </h2>
          <div className="grid grid-2">
            {features.map((feature, index) => (
              <div key={index} className="card">
                <div style={{ color: '#667eea', marginBottom: '16px' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '16px', color: '#333' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 0', color: 'white' }}>
        <div className="container">
          <h2 style={{
            fontSize: '36px',
            textAlign: 'center',
            marginBottom: '64px'
          }}>
            How RoomRevo Works
          </h2>
          <div className="grid grid-3">
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                1
              </div>
              <h3 style={{ marginBottom: '16px' }}>Upload Room Photos</h3>
              <p style={{ opacity: 0.8 }}>
                Simply take photos of your room and upload them to our platform
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                2
              </div>
              <h3 style={{ marginBottom: '16px' }}>AI Analysis</h3>
              <p style={{ opacity: 0.8 }}>
                Our AI analyzes your space and generates personalized design recommendations
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: '24px',
                fontWeight: 'bold'
              }}>
                3
              </div>
              <h3 style={{ marginBottom: '16px' }}>Transform Your Space</h3>
              <p style={{ opacity: 0.8 }}>
                Shop curated furniture packages or book professional installation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{
        padding: '80px 0',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '36px',
            textAlign: 'center',
            marginBottom: '64px',
            color: 'white'
          }}>
            What Our Customers Say
          </h2>
          <div className="grid grid-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div style={{ marginBottom: '16px' }}>
                  {Array(testimonial.rating).fill().map((_, i) => (
                    <Star key={i} size={20} fill="#ffd700" color="#ffd700" />
                  ))}
                </div>
                <p style={{ marginBottom: '16px', fontStyle: 'italic', color: '#666' }}>
                  "{testimonial.text}"
                </p>
                <p style={{ fontWeight: 'bold', color: '#333' }}>
                  - {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '80px 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h2 style={{
            fontSize: '36px',
            marginBottom: '24px'
          }}>
            Ready to Transform Your Space?
          </h2>
          <p style={{
            fontSize: '18px',
            marginBottom: '40px',
            opacity: 0.9
          }}>
            Join thousands of happy customers who have revolutionized their homes with RoomRevo
          </p>
          <Link to="/dashboard" className="btn btn-primary" style={{
            fontSize: '18px',
            padding: '16px 32px'
          }}>
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;