import React from 'react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PropertyCard({ property }) {
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div 
      className="property-card" 
      onClick={() => navigate(`/property/${property.id}`)} 
      style={{ cursor: 'pointer' }}
    >
      <div className="card-image-wrapper">
        <span className="card-badge">For {property.type}</span>
        <img 
          src={property.image_url} 
          alt={property.title} 
          className="card-image" 
        />
      </div>
      <div className="card-content">
        <h3 className="card-price">{formatPrice(property.price)}</h3>
        <h4 className="card-title">{property.title}</h4>
        
        <div className="card-location">
          <MapPin size={16} />
          {property.city}
        </div>
        <div className="card-features">
          <div className="feature">
            <Bed size={16} />
            {property.bedrooms} Beds
          </div>
          <div className="feature">
            <Bath size={16} />
            {property.bathrooms} Baths
          </div>
          <div className="feature">
            <Square size={16} />
            {property.area} sqft
          </div>
        </div>
      </div>
    </div>
  );
}
