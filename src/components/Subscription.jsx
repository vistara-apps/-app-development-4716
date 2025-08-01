import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Check, Crown, Star, Zap } from 'lucide-react';

const Subscription = () => {
  const { user, upgradeSubscription } = useUser();
  const { createSession } = usePaymentContext();
  const [processingPayment, setProcessingPayment] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: '$9',
      period: 'month',
      icon: <Zap size={32} />,
      features: [
        '3 room analyses per month',
        'Basic AI recommendations',
        'Standard furniture packages',
        'Email support'
      ],
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$29',
      period: 'month',
      icon: <Star size={32} />,
      features: [
        'Unlimited room analyses',
        'Advanced AI recommendations',
        'Premium furniture packages',
        'Priority support',
        '3D visualization',
        'Custom design consultations'
      ],
      popular: true
    },
    {
      id: 'luxury',
      name: 'Luxury',
      price: '$79',
      period: 'month',
      icon: <Crown size={32} />,
      features: [
        'Everything in Premium',
        'Full-service room makeover',
        'Professional installation',
        'Dedicated design consultant',
        'Custom furniture sourcing',
        'White-glove delivery'
      ],
      popular: false
    }
  ];

  const handleUpgrade = async (planId, planPrice) => {
    if (!user) {
      setError('Please log in to upgrade your subscription.');
      return;
    }

    setProcessingPayment(true);
    setError('');
    setSuccess('');

    try {
      await createSession(planPrice);
      upgradeSubscription(planId);
      setSuccess(`Successfully upgraded to ${planId.charAt(0).toUpperCase() + planId.slice(1)} plan!`);
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
    } finally {
      setProcessingPayment(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)', color: 'white', padding: '40px 0' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '64px' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>
            Choose Your Plan
          </h1>
          <p style={{ fontSize: '18px', opacity: 0.9, maxWidth: '600px', margin: '0 auto' }}>
            Transform your living spaces with AI-powered design recommendations. 
            Choose the plan that best fits your needs and budget.
          </p>
          {user && (
            <div style={{ 
              marginTop: '24px', 
              padding: '16px', 
              background: 'rgba(255, 255, 255, 0.1)', 
              borderRadius: '8px',
              display: 'inline-block'
            }}>
              Current Plan: <strong>{user.subscription_plan.charAt(0).toUpperCase() + user.subscription_plan.slice(1)}</strong>
            </div>
          )}
        </div>

        {error && (
          <div className="error text-center" style={{ marginBottom: '32px' }}>
            {error}
          </div>
        )}

        {success && (
          <div className="success text-center" style={{ marginBottom: '32px' }}>
            {success}
          </div>
        )}

        <div className="grid grid-3" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="card"
              style={{
                position: 'relative',
                border: plan.popular ? '3px solid #667eea' : '1px solid #e0e0e0',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                zIndex: plan.popular ? 2 : 1
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#667eea',
                  color: 'white',
                  padding: '4px 16px',
                  borderRadius: '16px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  Most Popular
                </div>
              )}

              <div className="text-center" style={{ marginBottom: '32px' }}>
                <div style={{ color: '#667eea', marginBottom: '16px' }}>
                  {plan.icon}
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '8px', color: '#333' }}>
                  {plan.name}
                </h3>
                <div style={{ marginBottom: '16px' }}>
                  <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#333' }}>
                    {plan.price}
                  </span>
                  <span style={{ color: '#666', marginLeft: '4px' }}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                marginBottom: '32px',
                color: '#666'
              }}>
                {plan.features.map((feature, index) => (
                  <li key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px'
                  }}>
                    <Check size={16} color="#667eea" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(plan.id, plan.price)}
                disabled={processingPayment || (user && user.subscription_plan === plan.id)}
                className={plan.popular ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ 
                  width: '100%',
                  opacity: (user && user.subscription_plan === plan.id) ? 0.6 : 1
                }}
              >
                {processingPayment ? (
                  <>
                    <div className="loading" style={{ marginRight: '8px' }}></div>
                    Processing...
                  </>
                ) : user && user.subscription_plan === plan.id ? (
                  'Current Plan'
                ) : (
                  `Get ${plan.name}`
                )}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: '80px', maxWidth: '800px', margin: '80px auto 0' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '48px', fontSize: '32px' }}>
            Frequently Asked Questions
          </h2>
          
          <div style={{ display: 'grid', gap: '24px' }}>
            <div className="card">
              <h3 style={{ color: '#333', marginBottom: '12px' }}>
                How does the AI room analysis work?
              </h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Our advanced AI analyzes your room photos to understand layout, dimensions, lighting, and existing furniture. 
                It then generates personalized design recommendations based on your style preferences and budget.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ color: '#333', marginBottom: '12px' }}>
                Can I cancel my subscription anytime?
              </h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Yes, you can cancel your subscription at any time. You'll continue to have access to premium features 
                until the end of your current billing period.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ color: '#333', marginBottom: '12px' }}>
                What's included in the furniture packages?
              </h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Our furniture packages include carefully curated items that work together harmoniously. 
                Each package comes with detailed specifications, pricing, and delivery timelines.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ color: '#333', marginBottom: '12px' }}>
                Do you offer professional installation?
              </h3>
              <p style={{ color: '#666', lineHeight: '1.6' }}>
                Yes, our Luxury plan includes full-service room makeover with professional installation. 
                Premium and Basic plans can add installation services for an additional fee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;