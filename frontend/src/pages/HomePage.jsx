import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

export default function HomePage() {
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchProperties = async (searchParams = {}) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (searchParams.city) query.append('city', searchParams.city);
      if (searchParams.type) query.append('type', searchParams.type);
      if (searchParams.maxBudget) query.append('max_budget', searchParams.maxBudget);
      
      const response = await fetch(`http://localhost:8001/api/properties?${query.toString()}`);
      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);
    fetchProperties({ city, type, maxBudget });
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <section className="hero">
        <div>
          <h1>Find Your Perfect Home</h1>
          <p>Discover premium properties in Hyderabad and Bangalore</p>
          
          <form className="search-box" onSubmit={handleSearch}>
            <div className="search-field">
              <label>City</label>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="">Any City</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Bangalore">Bangalore</option>
              </select>
            </div>
            
            <div className="search-field">
              <label>Property Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">Any Type</option>
                <option value="rent">For Rent</option>
                <option value="buy">For Buy</option>
              </select>
            </div>
            
            <div className="search-field">
              <label>Max Budget</label>
              <select value={maxBudget} onChange={(e) => setMaxBudget(e.target.value)}>
                <option value="">Any Budget</option>
                <option value="20000">₹20,000</option>
                <option value="50000">₹50,000</option>
                <option value="100000">₹1,00,000</option>
                <option value="5000000">₹50 Lakhs</option>
                <option value="10000000">₹1 Crore</option>
                <option value="50000000">₹5 Crores</option>
              </select>
            </div>
            
            <button type="submit" className="btn-primary">
              <Search size={20} style={{ marginRight: '0.5rem' }} />
              Search
            </button>
          </form>
        </div>
      </section>

      <section id="results-section" className="container" style={{ padding: '4rem 1.5rem' }}>
        <h2 className="section-title">
          {hasSearched ? 'Search Results' : 'Featured Properties'}
        </h2>
        
        {loading ? (
          <div className="empty-state">Loading properties...</div>
        ) : properties.length > 0 ? (
          <div className="property-grid">
            {properties.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No properties found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        )}
      </section>
    </div>
  );
}
