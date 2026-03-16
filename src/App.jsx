import { useState, useEffect } from 'react'
import axios from 'axios'
import PersonForm from './PersonForm'

function App() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPersons = () => {
    setLoading(true);
    axios.get('http://localhost:8080/api/persons')
      .then(res => {
        setPersons(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Java connection error", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPersons();
  }, []);

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      backgroundColor: '#aebdb7', 
      padding: '40px 0',
      fontFamily: 'Segoe UI, Roboto, Helvetica, Arial, sans-serif'
    }}>
      
      <div style={{ width: '90%', maxWidth: '1000px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#2d3436' }}>
          Person Database Management
        </h1>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
          <button 
            onClick={fetchPersons} 
            style={{ 
              padding: '12px 28px', 
              backgroundColor: '#226d41', 
              color: 'white', 
              border: 'none', 
              borderRadius: '30px', 
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px',
              boxShadow: '0 4px 15px rgba(26, 92, 53, 0.3)',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
             Refresh Table
          </button>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '25px', 
          borderRadius: '15px', 
          boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
          marginBottom: '40px'
        }}>
          <h3 style={{ marginTop: 0, color: '#22854b', borderBottom: '2px solid #f1f1f1', paddingBottom: '10px' }}>
            Registered Persons List
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#26804b' }}>
                <th style={{ padding: '15px 12px' }}>Full Name</th>
                <th style={{ padding: '15px 12px' }}>Birth Date</th>
                <th style={{ padding: '15px 12px' }}>Nationality</th>
                <th style={{ padding: '15px 12px' }}>Email</th>
                <th style={{ padding: '15px 12px' }}>Phone Number</th>
                <th style={{ padding: '15px 12px' }}>Address</th>
              </tr>
            </thead>
            <tbody style={{ color: '#2d3436' }}>
              {loading ? (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>Searching database...</td></tr>
              ) : persons.length > 0 ? (
                persons.map((p, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f1f1f1' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>{p.firstName} {p.lastName}</td>
                    <td style={{ padding: '12px' }}>{p.birthDate}</td>
                    <td style={{ padding: '12px' }}>{p.nationality}</td>
                    <td style={{ padding: '12px', color: '#2980b9' }}>{p.email}</td>
                    <td style={{ padding: '12px'}}>{p.phoneNumber}</td>
                    <td style={{ padding: '12px' }}>{p.street} {p.streetNumber}, {p.city}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#95a5a6' }}>The database is currently empty.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ 
          backgroundColor: 'white', 
          padding: '30px', 
          borderRadius: '15px', 
          boxShadow: '0 10px 25px rgba(0,0,0,0.05)' 
        }}>
            <PersonForm onPersonAdded={fetchPersons} />
        </div>

      </div>
    </div>
  );
}

export default App;
           