import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input, TextArea, Select } from '../components/Input';

export const ReportForm = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { reports, periods, addReport, updateReport, updateReportStatus } = useData();
  const navigate = useNavigate();
  
  const isEditing = !!id;
  const existingReport = isEditing ? reports.find(r => r.id === parseInt(id)) : null;

  const [formData, setFormData] = useState({
    periodId: '',
    title: '',
    summary: '',
    activities: '',
    results: '',
    attachments: []
  });

  const [fileInput, setFileInput] = useState('');

  useEffect(() => {
    if (existingReport) {
      setFormData({
        periodId: existingReport.periodId,
        title: existingReport.title,
        summary: existingReport.summary,
        activities: existingReport.activities,
        results: existingReport.results,
        attachments: existingReport.attachments || []
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddAttachment = () => {
    if (fileInput.trim()) {
      setFormData({
        ...formData,
        attachments: [...formData.attachments, fileInput.trim()]
      });
      setFileInput('');
    }
  };

  const handleRemoveAttachment = (index) => {
    setFormData({
      ...formData,
      attachments: formData.attachments.filter((_, i) => i !== index)
    });
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      periodId: parseInt(formData.periodId),
      satkerId: currentUser.satkerId,
      status: 'draft',
      createdBy: currentUser.id
    };

    if (isEditing) {
      updateReport(parseInt(id), data);
    } else {
      addReport(data);
    }
    navigate('/reports');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      if (existingReport.status === 'draft' || existingReport.status === 'revision-requested') {
        updateReportStatus(
          parseInt(id),
          'submitted-to-assistant',
          'Laporan diajukan ke Assistant',
          currentUser.id
        );
      }
    } else {
      const data = {
        ...formData,
        periodId: parseInt(formData.periodId),
        satkerId: currentUser.satkerId,
        status: 'submitted-to-assistant',
        createdBy: currentUser.id
      };
      const newReport = addReport(data);
      updateReportStatus(
        newReport.id,
        'submitted-to-assistant',
        'Laporan diajukan ke Assistant',
        currentUser.id
      );
    }
    navigate('/reports');
  };

  const activePeriods = periods.filter(p => p.status === 'active');

  return (
    <div>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        {isEditing ? 'Edit Report' : 'Create New Report'}
      </h1>

      <Card>
        <form onSubmit={handleSubmit}>
          <Select
            label="Reporting Period"
            value={formData.periodId}
            onChange={(e) => setFormData({ ...formData, periodId: e.target.value })}
            options={activePeriods.map(p => ({
              value: p.id,
              label: `${p.name} (${p.type === 'triwulan' ? 'Quarterly' : 'Semester'})`
            }))}
            required
          />

          <Input
            label="Report Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter report title"
            required
          />

          <TextArea
            label="Summary"
            value={formData.summary}
            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            placeholder="Brief summary of the report"
            rows={3}
            required
          />

          <TextArea
            label="Activities"
            value={formData.activities}
            onChange={(e) => setFormData({ ...formData, activities: e.target.value })}
            placeholder="Describe activities performed during this period"
            rows={5}
            required
          />

          <TextArea
            label="Results"
            value={formData.results}
            onChange={(e) => setFormData({ ...formData, results: e.target.value })}
            placeholder="Describe the results and outcomes"
            rows={5}
            required
          />

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              Attachments (Demo - File names only)
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Input
                value={fileInput}
                onChange={(e) => setFileInput(e.target.value)}
                placeholder="Enter file name (e.g., document.pdf)"
                style={{ marginBottom: 0 }}
              />
              <Button type="button" onClick={handleAddAttachment} size="sm">
                Add
              </Button>
            </div>
            {formData.attachments.length > 0 && (
              <div style={{ 
                border: '1px solid #e5e7eb', 
                borderRadius: '6px', 
                padding: '0.75rem',
                marginTop: '0.5rem'
              }}>
                {formData.attachments.map((file, index) => (
                  <div 
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.5rem',
                      backgroundColor: '#f9fafb',
                      borderRadius: '4px',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <span style={{ fontSize: '0.875rem', color: '#374151' }}>{file}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAttachment(index)}
                      style={{
                        border: 'none',
                        backgroundColor: 'transparent',
                        color: '#ef4444',
                        fontSize: '0.875rem',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'flex-end',
            marginTop: '2rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid #e5e7eb'
          }}>
            <Button variant="secondary" onClick={() => navigate('/reports')} type="button">
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={handleSaveDraft} 
              type="button"
              icon={Save}
            >
              Save as Draft
            </Button>
            <Button type="submit" icon={Send}>
              Submit to Assistant
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
