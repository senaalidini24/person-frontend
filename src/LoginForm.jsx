import React, { useState } from 'react';
import axios from 'axios';

const LoginForm = ({ onLoginSuccess }) => {
    const [credentials, setCredentials] = useState({
        email: '', // Promenila sam u email jer to traži tvoj UserController
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Resetuj grešku pre novog pokušaja

        try {
            // 1. Šaljemo podatke na /auth/signin, ne na /api/persons!
            const response = await axios.post('http://localhost:8090/auth/signin', {
                email: credentials.email,
                password: credentials.password
            });

            // 2. Proveravamo da li smo dobili JWT token
            if (response.data && response.data.jwt) {
                // Čuvamo pravi JWT token, a ne btoa string
                localStorage.setItem('userToken', response.data.jwt);
                onLoginSuccess(); 
            } else {
                setError('Neuspešna prijava, pokušajte ponovo.');
            }
        } catch (err) {
            console.error("Login error:", err);
            setError('Pogrešan email ili lozinka!');
        }
    };

    return (
        <div style={{ 
            maxWidth: '350px', 
            margin: '50px auto', 
            textAlign: 'center',
            padding: '30px',
            backgroundColor: 'white',
            borderRadius: '15px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ color: '#226d41', marginBottom: '20px' }}>Prijava na sistem</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        style={{ padding: '10px', width: '90%', borderRadius: '5px', border: '1px solid #ddd' }}
                        type="email" // Tip je sada email
                        name="email"
                        placeholder="Vaš Email"
                        value={credentials.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <input
                        style={{ padding: '10px', width: '90%', borderRadius: '5px', border: '1px solid #ddd' }}
                        type="password"
                        name="password"
                        placeholder="Lozinka"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                {error && <p style={{ color: '#e74c3c', fontSize: '14px' }}>{error}</p>}
                <button 
                    type="submit"
                    style={{
                        padding: '10px 30px',
                        backgroundColor: '#226d41',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Uloguj se
                </button>
            </form>
        </div>
    );
};

export default LoginForm;