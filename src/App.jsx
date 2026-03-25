import { useState, useEffect } from 'react'
import axios from 'axios'
import PersonForm from './PersonForm'
import LoginForm from './LoginForm'

function App() {
  const [persons, setPersons] = useState([]); 
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('userToken'));
  const [loading, setLoading] = useState(false);

  const fetchPersons = () => {
    const token = localStorage.getItem('userToken');
    if (!token) return;

    setLoading(true);
    axios.get('http://localhost:8090/api/persons', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => {
      setPersons(Array.isArray(res.data) ? res.data : []);
      setLoading(false);
    })
    .catch((err) => {
      console.error("Connection error", err);
      setLoading(false);
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
          handleLogout();
      }
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    setIsLoggedIn(false);
    setPersons([]);
  };

  useEffect(() => {
    if (isLoggedIn) fetchPersons();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <LoginForm onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div style={{ backgroundColor: '#aebdb7', minHeight: '100vh', padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <button onClick={handleLogout} 
                style={{ float: 'right', padding: '10px 20px', backgroundColor: '#d63031', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Logout
        </button>
        <h1 style={{ textAlign: 'center', color: '#2d3436' }}>Person Database Management</h1>
        
        <PersonForm onPersonAdded={fetchPersons} />
        
        <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '15px', marginTop: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
           <h3 style={{ color: '#226d41', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Registered Persons List</h3>
           
           {loading ? (
             <p style={{ textAlign: 'center' }}>Loading data from server...</p>
           ) : persons.length > 0 ? (
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #eee' }}>
                        <th style={{ padding: '10px' }}>Name</th>
                        <th style={{ padding: '10px' }}>Email</th>
                        <th style={{ padding: '10px' }}>Nationality</th>
                    </tr>
                </thead>
                <tbody>
                    {persons.map((p, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px' }}>{p.firstName} {p.lastName}</td>
                            <td style={{ padding: '10px' }}>{p.email}</td>
                            <td style={{ padding: '10px' }}>{p.nationality}</td>
                        </tr>
                    ))}
                </tbody>
             </table>
           ) : (
             <p style={{ textAlign: 'center', color: '#636e72' }}>No records found in the database.</p>
           )}
        </div>
      </div>
    </div>
  );
}

export default App;