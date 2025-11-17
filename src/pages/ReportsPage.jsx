import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';
import { Select } from '../components/Input';
import { formatDate, getSatkerName, getPeriodName, isAssistantRole } from '../utils/helpers';

export const ReportsPage = () => {
  const { currentUser } = useAuth();
  const { reports, satkerList, periods, assistants } = useData();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    periodId: '',
    satkerId: '',
    status: '',
    type: ''
  });

  const userRole = currentUser?.role;
  const isSatker = userRole === 'satker';

  const filteredReports = useMemo(() => {
    let filtered = [...reports];

    if (userRole === 'satker') {
      filtered = filtered.filter(r => r.satkerId === currentUser?.satkerId);
    } else if (isAssistantRole(userRole)) {
      const assistant = assistants.find(a => a.role === userRole);
      const assignedSatkerIds = satkerList
        .filter(s => s.assistantId === assistant?.id)
        .map(s => s.id);
      filtered = filtered.filter(r => assignedSatkerIds.includes(r.satkerId));
    }

    if (filters.periodId) {
      filtered = filtered.filter(r => r.periodId === parseInt(filters.periodId));
    }
    if (filters.satkerId) {
      filtered = filtered.filter(r => r.satkerId === parseInt(filters.satkerId));
    }
    if (filters.status) {
      filtered = filtered.filter(r => r.status === filters.status);
    }
    if (filters.type) {
      filtered = filtered.filter(r => {
        const period = periods.find(p => p.id === r.periodId);
        return period?.type === filters.type;
      });
    }

    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [reports, filters, userRole, currentUser, assistants, satkerList, periods]);

  const columns = [
    ...(userRole !== 'satker' ? [{
      header: 'Satker',
      accessor: 'satkerId',
      render: (val) => getSatkerName(val, satkerList)
    }] : []),
    {
      header: 'Period',
      accessor: 'periodId',
      render: (val) => getPeriodName(val, periods)
    },
    { header: 'Title', accessor: 'title' },
    {
      header: 'Created',
      accessor: 'createdAt',
      render: (val) => formatDate(val)
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (val) => <Badge status={val} />
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827' }}>
          Reports
        </h1>
        {isSatker && (
          <Button icon={Plus} onClick={() => navigate('/reports/new')}>
            Create Report
          </Button>
        )}
      </div>

      <Card style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Filter size={20} color="#6b7280" />
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151' }}>Filters</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <Select
            label="Period"
            value={filters.periodId}
            onChange={(e) => setFilters({ ...filters, periodId: e.target.value })}
            options={periods.map(p => ({ value: p.id, label: p.name }))}
            placeholder="All Periods"
          />
          {userRole !== 'satker' && (
            <Select
              label="Satker"
              value={filters.satkerId}
              onChange={(e) => setFilters({ ...filters, satkerId: e.target.value })}
              options={satkerList.map(s => ({ value: s.id, label: s.name }))}
              placeholder="All Satker"
            />
          )}
          <Select
            label="Type"
            value={filters.type}
            onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            options={[
              { value: 'triwulan', label: 'Triwulan' },
              { value: 'semester', label: 'Semester' }
            ]}
            placeholder="All Types"
          />
          <Select
            label="Status"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            options={[
              { value: 'draft', label: 'Draft' },
              { value: 'submitted-to-assistant', label: 'Submitted to Assistant' },
              { value: 'revision-requested', label: 'Revision Requested' },
              { value: 'sent-to-panglima', label: 'Sent to Panglima' },
              { value: 'approved-by-panglima', label: 'Approved by Panglima' },
              { value: 'rejected', label: 'Rejected' }
            ]}
            placeholder="All Statuses"
          />
        </div>
        {(filters.periodId || filters.satkerId || filters.status || filters.type) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFilters({ periodId: '', satkerId: '', status: '', type: '' })}
            style={{ marginTop: '1rem' }}
          >
            Clear Filters
          </Button>
        )}
      </Card>

      <Card>
        <Table
          columns={columns}
          data={filteredReports}
          onRowClick={(row) => navigate(`/reports/${row.id}`)}
        />
      </Card>
    </div>
  );
};
