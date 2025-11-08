// src/pages/Signup.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const nav = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signup(form);
      nav('/');
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'url(https://cache.careers360.mobi/media/presets/720X480/colleges/social-media/media-gallery/44308/2022/2/17/main-building-1.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        padding: '40px 20px',
        fontFamily: '"Merriweather", serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.85) 0%, rgba(118, 75, 162, 0.85) 100%)',
          zIndex: 0,
        }}
      />
      <div
        style={{
          maxWidth: 450,
          width: '100%',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <h2
          style={{
            fontFamily: '"Merriweather", serif',
            fontWeight: 700,
            fontSize: '32px',
            marginBottom: '8px',
            color: '#333',
            textAlign: 'center',
          }}
        >
          Create Account
        </h2>
        <p
          style={{
            fontFamily: '"Merriweather", serif',
            fontSize: '14px',
            color: '#666',
            textAlign: 'center',
            marginBottom: '30px',
          }}
        >
          Join us and start designing
        </p>
        {error && (
          <div
            style={{
              color: '#dc3545',
              marginBottom: '20px',
              padding: '12px',
              background: '#ffe6e6',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: '"Merriweather", serif',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: '20px' }}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={onChange}
            required
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              border: '2px solid #e0e0e0',
              fontSize: '15px',
              fontFamily: '"Merriweather", serif',
              transition: 'all 0.3s',
              outline: 'none',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#667eea')}
            onBlur={(e) => (e.target.style.borderColor = '#e0e0e0')}
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={onChange}
            required
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              border: '2px solid #e0e0e0',
              fontSize: '15px',
              fontFamily: '"Merriweather", serif',
              transition: 'all 0.3s',
              outline: 'none',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#667eea')}
            onBlur={(e) => (e.target.style.borderColor = '#e0e0e0')}
          />
          <input
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={onChange}
            required
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              border: '2px solid #e0e0e0',
              fontSize: '15px',
              fontFamily: '"Merriweather", serif',
              transition: 'all 0.3s',
              outline: 'none',
            }}
            onFocus={(e) => (e.target.style.borderColor = '#667eea')}
            onBlur={(e) => (e.target.style.borderColor = '#e0e0e0')}
          />
          <button
            type="submit"
            style={{
              padding: '14px',
              borderRadius: '10px',
              border: 'none',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              fontSize: '16px',
              fontFamily: '"Merriweather", serif',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
            }}
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
}
