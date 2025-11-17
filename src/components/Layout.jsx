import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Calendar, 
  FileText, 
  History, 
  BarChart3,
  LogOut,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Layout = ({ children }) => {
  const { currentUser, logout, switchRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSwitchRole = (role) => {
    switchRole(role);
    setRoleDropdownOpen(false);
    navigate('/dashboard');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/satker', label: 'Satker', icon: Building2, roles: ['panglima', 'asisten-operasi', 'asisten-komlek', 'asisten-personel', 'asisten-logistik', 'asisten-intel'] },
    { path: '/assistants', label: 'Assistants', icon: Users, roles: ['panglima'] },
    { path: '/periods', label: 'Periods', icon: Calendar, roles: ['panglima', 'asisten-operasi', 'asisten-komlek', 'asisten-personel', 'asisten-logistik', 'asisten-intel'] },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/history', label: 'History', icon: History },
    { path: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['panglima', 'asisten-operasi', 'asisten-komlek', 'asisten-personel', 'asisten-logistik', 'asisten-intel'] }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    !item.roles || item.roles.includes(currentUser?.role)
  );

  const demoRoles = [
    { role: 'panglima', label: 'Panglima' },
    { role: 'asisten-operasi', label: 'Asisten Operasi' },
    { role: 'asisten-komlek', label: 'Asisten Komlek' },
    { role: 'asisten-personel', label: 'Asisten Personel' },
    { role: 'asisten-logistik', label: 'Asisten Logistik' },
    { role: 'asisten-intel', label: 'Asisten Intel' },
    { role: 'satker', label: 'Satker' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      {/* Sidebar */}
      <div
        style={{
          width: sidebarOpen ? '250px' : '0',
          backgroundColor: '#1f2937',
          color: 'white',
          transition: 'width 0.3s',
          overflow: 'hidden',
          position: 'fixed',
          height: '100vh',
          zIndex: 100
        }}
      >
        <div style={{ padding: '1.5rem' }}>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            Satker Admin
          </h1>
          <nav>
            {filteredMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '6px',
                    marginBottom: '0.5rem',
                    backgroundColor: isActive ? '#374151' : 'transparent',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = '#374151';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? '250px' : '0',
          transition: 'margin-left 0.3s',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Top Navbar */}
        <div
          style={{
            backgroundColor: 'white',
            borderBottom: '1px solid #e5e7eb',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 50
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              padding: '0.5rem',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Role Switcher Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  backgroundColor: 'white',
                  fontSize: '0.875rem'
                }}
              >
                <span style={{ fontWeight: '500' }}>{currentUser?.name}</span>
                <ChevronDown size={16} />
              </button>
              
              {roleDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '0.5rem',
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    minWidth: '200px',
                    zIndex: 1000
                  }}
                >
                  <div style={{ padding: '0.5rem' }}>
                    <div style={{ 
                      padding: '0.5rem 0.75rem', 
                      fontSize: '0.75rem', 
                      fontWeight: '600',
                      color: '#6b7280',
                      textTransform: 'uppercase'
                    }}>
                      Switch Role (Demo)
                    </div>
                    {demoRoles.map((r) => (
                      <button
                        key={r.role}
                        onClick={() => handleSwitchRole(r.role)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          padding: '0.5rem 0.75rem',
                          border: 'none',
                          backgroundColor: currentUser?.role === r.role ? '#f3f4f6' : 'transparent',
                          fontSize: '0.875rem',
                          borderRadius: '4px',
                          marginBottom: '0.25rem'
                        }}
                        onMouseEnter={(e) => {
                          if (currentUser?.role !== r.role) {
                            e.currentTarget.style.backgroundColor = '#f9fafb';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (currentUser?.role !== r.role) {
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }
                        }}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                border: 'none',
                borderRadius: '6px',
                backgroundColor: '#ef4444',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: '1.5rem', flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
};
