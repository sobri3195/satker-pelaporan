export const Card = ({ children, className = '' }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      padding: '1.5rem',
      ...parseClassName(className)
    }}>
      {children}
    </div>
  );
};

export const StatsCard = ({ title, value, icon: Icon, color = '#3b82f6' }) => {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>{title}</p>
          <p style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827' }}>{value}</p>
        </div>
        {Icon && (
          <div style={{
            backgroundColor: `${color}20`,
            padding: '0.75rem',
            borderRadius: '8px'
          }}>
            <Icon size={24} color={color} />
          </div>
        )}
      </div>
    </Card>
  );
};

const parseClassName = (className) => {
  const styles = {};
  if (className.includes('mb-')) {
    const mb = className.match(/mb-(\d+)/)?.[1];
    if (mb) styles.marginBottom = `${parseInt(mb) * 0.25}rem`;
  }
  return styles;
};
