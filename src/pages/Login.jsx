import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loginAsRole } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  const handleQuickLogin = (role) => {
    const result = loginAsRole(role);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const demoAccounts = [
    { role: 'panglima', label: 'Panglima (Commander)', color: '#8b5cf6' },
    { role: 'asisten-operasi', label: 'Asisten Operasi', color: '#3b82f6' },
    { role: 'asisten-komlek', label: 'Asisten Komlek', color: '#06b6d4' },
    { role: 'asisten-personel', label: 'Asisten Personel', color: '#10b981' },
    { role: 'asisten-logistik', label: 'Asisten Logistik', color: '#f59e0b' },
    { role: 'asisten-intel', label: 'Asisten Intel', color: '#ef4444' },
    { role: 'satker', label: 'Satker', color: '#6b7280' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem'
    }}>
      <div style={{ width: '100%', maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
            Satker Admin Panel
          </h1>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
            Demo Mode - Hierarchical Reporting System
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Login Form */}
          <Card>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', color: '#111827' }}>
              Login with Credentials
            </h2>
            <form onSubmit={handleSubmit}>
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@demo"
                required
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="demo123"
                required
              />
              {error && (
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  borderRadius: '6px',
                  marginBottom: '1rem',
                  fontSize: '0.875rem'
                }}>
                  {error}
                </div>
              )}
              <Button type="submit" style={{ width: '100%' }}>
                Login
              </Button>
            </form>

            <div style={{ 
              marginTop: '1.5rem', 
              paddingTop: '1.5rem', 
              borderTop: '1px solid #e5e7eb',
              fontSize: '0.875rem',
              color: '#6b7280'
            }}>
              <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Demo Credentials:</p>
              <p>Email: panglima@demo / ops@demo / satker1@demo</p>
              <p>Password: demo123</p>
            </div>
          </Card>

          {/* Quick Login Buttons */}
          <Card>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', color: '#111827' }}>
              Quick Demo Login
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
              Click any role below to login instantly:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {demoAccounts.map((account) => (
                <button
                  key={account.role}
                  onClick={() => handleQuickLogin(account.role)}
                  style={{
                    padding: '0.75rem 1rem',
                    border: 'none',
                    borderRadius: '6px',
                    backgroundColor: account.color,
                    color: 'white',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    textAlign: 'left',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  Login as {account.label}
                </button>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '2rem', 
          color: 'white',
          fontSize: '0.875rem'
        }}>
          <p>🚀 Demo Mode: No backend, all data in memory</p>
          <p style={{ marginTop: '0.5rem' }}>Data will reset on page refresh</p>
        </div>
      </div>
    </div>
  );
};
