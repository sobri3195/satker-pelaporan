export const Input = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false,
  disabled = false,
  error,
  ...props 
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
          {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '0.625rem 0.875rem',
          fontSize: '0.875rem',
          border: `1px solid ${error ? '#ef4444' : '#d1d5db'}`,
          borderRadius: '6px',
          outline: 'none',
          transition: 'border-color 0.15s',
          backgroundColor: disabled ? '#f3f4f6' : 'white'
        }}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = '#3b82f6';
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = '#d1d5db';
        }}
        {...props}
      />
      {error && (
        <p style={{ 
          fontSize: '0.75rem', 
          color: '#ef4444', 
          marginTop: '0.25rem' 
        }}>
          {error}
        </p>
      )}
    </div>
  );
};

export const TextArea = ({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  required = false,
  rows = 4,
  disabled = false,
  error
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
          {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '0.625rem 0.875rem',
          fontSize: '0.875rem',
          border: `1px solid ${error ? '#ef4444' : '#d1d5db'}`,
          borderRadius: '6px',
          outline: 'none',
          resize: 'vertical',
          fontFamily: 'inherit',
          transition: 'border-color 0.15s',
          backgroundColor: disabled ? '#f3f4f6' : 'white'
        }}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = '#3b82f6';
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = '#d1d5db';
        }}
      />
      {error && (
        <p style={{ 
          fontSize: '0.75rem', 
          color: '#ef4444', 
          marginTop: '0.25rem' 
        }}>
          {error}
        </p>
      )}
    </div>
  );
};

export const Select = ({ 
  label, 
  value, 
  onChange, 
  options, 
  required = false,
  disabled = false,
  placeholder = 'Select...',
  error
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: '#374151',
          marginBottom: '0.5rem'
        }}>
          {label}
          {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '0.625rem 0.875rem',
          fontSize: '0.875rem',
          border: `1px solid ${error ? '#ef4444' : '#d1d5db'}`,
          borderRadius: '6px',
          outline: 'none',
          backgroundColor: disabled ? '#f3f4f6' : 'white',
          transition: 'border-color 0.15s'
        }}
        onFocus={(e) => {
          if (!error) e.target.style.borderColor = '#3b82f6';
        }}
        onBlur={(e) => {
          if (!error) e.target.style.borderColor = '#d1d5db';
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((opt, idx) => (
          <option key={idx} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p style={{ 
          fontSize: '0.75rem', 
          color: '#ef4444', 
          marginTop: '0.25rem' 
        }}>
          {error}
        </p>
      )}
    </div>
  );
};
