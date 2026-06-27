import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowLeft } from 'lucide-react';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`http://localhost:8001/api/properties/${id}`);
        const data = await response.json();
        setProperty(data);
      } catch (error) {
        console.error("Error fetching property:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) {
    return <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>Loading property details...</div>;
  }

  if (!property || property.detail) {
    return <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>Property not found.</div>;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', animation: 'fadeIn 0.4s ease-in-out' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontSize: '1rem', color: 'var(--text-muted)' }}
      >
        <ArrowLeft size={20} /> Back to Search
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem', backgroundColor: 'var(--surface-color)', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
        <img 
          src={property.image_url} 
          alt={property.title} 
          style={{ width: '100%', height: '500px', objectFit: 'cover' }} 
        />
        
        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="card-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '1rem' }}>For {property.type}</span>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>{property.title}</h1>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                <MapPin size={20} /> {property.city}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>
                {formatPrice(property.price)}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', padding: '1.5rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', margin: '1.5rem 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
              <Bed size={24} color="var(--primary-color)" /> {property.bedrooms} Bedrooms
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
              <Bath size={24} color="var(--primary-color)" /> {property.bathrooms} Bathrooms
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem' }}>
              <Square size={24} color="var(--primary-color)" /> {property.area} sqft
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Property Overview</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', opacity: 0.9 }}>
              {property.description}
            </p>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <button className="btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }} onClick={() => alert('Contacting agent for ' + property.title)}>
              Contact Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
