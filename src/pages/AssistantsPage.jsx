import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Users } from 'lucide-react';

export const AssistantsPage = () => {
  const { assistants, satkerList } = useData();

  return (
    <div>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        Assistant Management
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {assistants.map((assistant) => {
          const assignedSatker = satkerList.filter(s => s.assistantId === assistant.id);
          
          return (
            <Card key={assistant.id}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div
                  style={{
                    backgroundColor: '#3b82f620',
                    padding: '0.75rem',
                    borderRadius: '8px'
                  }}
                >
                  <Users size={24} color="#3b82f6" />
                </div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                    {assistant.name}
                  </h2>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1rem' }}>
                    {assistant.description}
                  </p>
                  
                  <div style={{ 
                    backgroundColor: '#f9fafb', 
                    padding: '0.75rem', 
                    borderRadius: '6px',
                    marginBottom: '0.75rem'
                  }}>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                      Demo Account
                    </p>
                    <p style={{ fontSize: '0.875rem', fontWeight: '500', color: '#111827' }}>
                      {assistant.email}
                    </p>
                  </div>

                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                      Assigned Satker ({assignedSatker.length})
                    </p>
                    {assignedSatker.length > 0 ? (
                      <ul style={{ 
                        fontSize: '0.875rem', 
                        color: '#6b7280',
                        paddingLeft: '1.25rem',
                        margin: 0
                      }}>
                        {assignedSatker.map(satker => (
                          <li key={satker.id} style={{ marginBottom: '0.25rem' }}>
                            {satker.name} ({satker.code})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p style={{ fontSize: '0.875rem', color: '#9ca3af', fontStyle: 'italic' }}>
                        No satker assigned
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
