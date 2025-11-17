export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick, 
  disabled = false,
  type = 'button',
  icon: Icon,
  style = {}
}) => {
  const baseStyle = {
    padding: size === 'sm' ? '0.5rem 1rem' : size === 'lg' ? '0.75rem 1.5rem' : '0.625rem 1.25rem',
    fontSize: size === 'sm' ? '0.875rem' : '1rem',
    borderRadius: '6px',
    border: 'none',
    fontWeight: '500',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s'
  };

  const variants = {
    primary: {
      backgroundColor: '#3b82f6',
      color: 'white'
    },
    secondary: {
      backgroundColor: '#6b7280',
      color: 'white'
    },
    success: {
      backgroundColor: '#10b981',
      color: 'white'
    },
    danger: {
      backgroundColor: '#ef4444',
      color: 'white'
    },
    warning: {
      backgroundColor: '#f59e0b',
      color: 'white'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#3b82f6',
      border: '1px solid #3b82f6'
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...baseStyle,
        ...variants[variant],
        ...style
      }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};
