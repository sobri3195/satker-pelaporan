import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Edit } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { TextArea } from '../components/Input';
import { Modal } from '../components/Modal';
import { formatDateTime, getSatkerName, getPeriodName, isAssistantRole } from '../utils/helpers';

export const ReportDetail = () => {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { reports, satkerList, periods, assistants, updateReportStatus } = useData();
  const navigate = useNavigate();

  const report = reports.find(r => r.id === parseInt(id));
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionType, setActionType] = useState('');
  const [comment, setComment] = useState('');

  if (!report) {
    return (
      <div>
        <Card>
          <p>Report not found</p>
        </Card>
      </div>
    );
  }

  const userRole = currentUser?.role;
  const satker = satkerList.find(s => s.id === report.satkerId);
  const period = periods.find(p => p.id === report.periodId);
  const assistant = assistants.find(a => a.id === satker?.assistantId);

  const canEdit = userRole === 'satker' && 
    currentUser?.satkerId === report.satkerId && 
    (report.status === 'draft' || report.status === 'revision-requested');

  const canAssistantReview = isAssistantRole(userRole) && 
    assistant?.role === userRole && 
    (report.status === 'submitted-to-assistant' || report.status === 'resubmitted-after-revision');

  const canPanglimaReview = userRole === 'panglima' && 
    report.status === 'sent-to-panglima';

  const handleOpenActionModal = (type) => {
    setActionType(type);
    setComment('');
    setIsActionModalOpen(true);
  };

  const handleCloseActionModal = () => {
    setIsActionModalOpen(false);
    setActionType('');
    setComment('');
  };

  const handleAction = () => {
    let newStatus = '';
    
    if (actionType === 'approve-assistant') {
      newStatus = 'sent-to-panglima';
    } else if (actionType === 'reject-assistant') {
      newStatus = 'revision-requested';
    } else if (actionType === 'approve-panglima') {
      newStatus = 'approved-by-panglima';
    } else if (actionType === 'reject-panglima') {
      newStatus = 'rejected';
    }

    updateReportStatus(report.id, newStatus, comment, currentUser.id);
    handleCloseActionModal();
    navigate('/reports');
  };

  return (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <Button variant="outline" onClick={() => navigate('/reports')} icon={ArrowLeft}>
          Back to Reports
        </Button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>
            {report.title}
          </h1>
          <Badge status={report.status} />
        </div>
        {canEdit && (
          <Button onClick={() => navigate(`/reports/${report.id}/edit`)} icon={Edit}>
            Edit Report
          </Button>
        )}
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Report Information
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <InfoItem label="Satker" value={getSatkerName(report.satkerId, satkerList)} />
            <InfoItem label="Assigned Assistant" value={assistant?.name || '-'} />
            <InfoItem label="Period" value={getPeriodName(report.periodId, periods)} />
            <InfoItem label="Period Type" value={period?.type === 'triwulan' ? 'Triwulan' : 'Semester'} />
            <InfoItem label="Created" value={formatDateTime(report.createdAt)} />
            <InfoItem label="Submitted" value={formatDateTime(report.submittedAt)} />
          </div>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Summary
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.6' }}>
            {report.summary}
          </p>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Activities
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
            {report.activities}
          </p>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Results
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
            {report.results}
          </p>
        </Card>

        {report.attachments && report.attachments.length > 0 && (
          <Card>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
              Attachments
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {report.attachments.map((file, index) => (
                <div
                  key={index}
                  style={{
                    padding: '0.75rem',
                    backgroundColor: '#f9fafb',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}
                >
                  📎 {file}
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            History & Audit Trail
          </h2>
          <div style={{ position: 'relative' }}>
            {report.history.map((entry, index) => (
              <div
                key={index}
                style={{
                  position: 'relative',
                  paddingLeft: '2rem',
                  paddingBottom: '1.5rem',
                  borderLeft: index < report.history.length - 1 ? '2px solid #e5e7eb' : 'none'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '-6px',
                    top: '0',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#3b82f6',
                    border: '2px solid white'
                  }}
                />
                <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                  {formatDateTime(entry.timestamp)}
                </div>
                <div style={{ fontSize: '0.875rem', color: '#111827', marginBottom: '0.25rem' }}>
                  <Badge status={entry.toStatus} />
                </div>
                {entry.comment && (
                  <div style={{ 
                    fontSize: '0.875rem', 
                    color: '#6b7280',
                    fontStyle: 'italic',
                    marginTop: '0.5rem',
                    padding: '0.5rem',
                    backgroundColor: '#f9fafb',
                    borderRadius: '4px'
                  }}>
                    "{entry.comment}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {(canAssistantReview || canPanglimaReview) && (
          <Card>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
              Review Actions
            </h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {canAssistantReview && (
                <>
                  <Button
                    variant="success"
                    icon={CheckCircle}
                    onClick={() => handleOpenActionModal('approve-assistant')}
                  >
                    Approve & Send to Panglima
                  </Button>
                  <Button
                    variant="warning"
                    icon={XCircle}
                    onClick={() => handleOpenActionModal('reject-assistant')}
                  >
                    Request Revision
                  </Button>
                </>
              )}
              {canPanglimaReview && (
                <>
                  <Button
                    variant="success"
                    icon={CheckCircle}
                    onClick={() => handleOpenActionModal('approve-panglima')}
                  >
                    Final Approval
                  </Button>
                  <Button
                    variant="danger"
                    icon={XCircle}
                    onClick={() => handleOpenActionModal('reject-panglima')}
                  >
                    Reject
                  </Button>
                </>
              )}
            </div>
          </Card>
        )}
      </div>

      <Modal
        isOpen={isActionModalOpen}
        onClose={handleCloseActionModal}
        title={actionType.includes('approve') ? 'Approve Report' : 'Request Revision'}
        size="md"
      >
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
            {actionType.includes('approve')
              ? 'Add a comment (optional):'
              : 'Please provide a reason for requesting revision:'}
          </p>
          <TextArea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter your comment..."
            rows={4}
            required={!actionType.includes('approve')}
          />
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={handleCloseActionModal}>
              Cancel
            </Button>
            <Button
              variant={actionType.includes('approve') ? 'success' : 'warning'}
              onClick={handleAction}
              disabled={!actionType.includes('approve') && !comment.trim()}
            >
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const InfoItem = ({ label, value }) => (
  <div>
    <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
      {label}
    </p>
    <p style={{ fontSize: '0.875rem', fontWeight: '500', color: '#111827' }}>
      {value || '-'}
    </p>
  </div>
);
