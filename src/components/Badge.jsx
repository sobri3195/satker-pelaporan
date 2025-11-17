import { getStatusColor, getStatusLabel } from '../utils/helpers';

export const Badge = ({ status }) => {
  const color = getStatusColor(status);
  const label = getStatusLabel(status);

  return (
    <span style={{
      display: 'inline-block',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '500',
      backgroundColor: `${color}20`,
      color: color
    }}>
      {label}
    </span>
  );
};
