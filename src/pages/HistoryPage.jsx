import { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';
import { Select } from '../components/Input';
import { Filter } from 'lucide-react';
import { formatDateTime, getSatkerName, getPeriodName } from '../utils/helpers';
import { mockUsers } from '../data/mockData';

export const HistoryPage = () => {
  const { reports, satkerList, periods } = useData();
  const [filters, setFilters] = useState({
    satkerId: '',
    periodId: '',
    status: ''
  });

  const allHistoryEntries = useMemo(() => {
    const entries = [];
    reports.forEach(report => {
      report.history.forEach(historyEntry => {
        const user = mockUsers.find(u => u.id === historyEntry.userId);
        entries.push({
          ...historyEntry,
          reportId: report.id,
          reportTitle: report.title,
          satkerId: report.satkerId,
          periodId: report.periodId,
          userName: user?.name || 'Unknown'
        });
      });
    });
    return entries.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [reports]);

  const filteredEntries = useMemo(() => {
    let filtered = [...allHistoryEntries];

    if (filters.satkerId) {
      filtered = filtered.filter(e => e.satkerId === parseInt(filters.satkerId));
    }
    if (filters.periodId) {
      filtered = filtered.filter(e => e.periodId === parseInt(filters.periodId));
    }
    if (filters.status) {
      filtered = filtered.filter(e => e.toStatus === filters.status);
    }

    return filtered;
  }, [allHistoryEntries, filters]);

  const columns = [
    {
      header: 'Time',
      accessor: 'timestamp',
      render: (val) => formatDateTime(val)
    },
    {
      header: 'Report',
      accessor: 'reportTitle'
    },
    {
      header: 'Satker',
      accessor: 'satkerId',
      render: (val) => getSatkerName(val, satkerList)
    },
    {
      header: 'Period',
      accessor: 'periodId',
      render: (val) => getPeriodName(val, periods)
    },
    {
      header: 'User',
      accessor: 'userName'
    },
    {
      header: 'From Status',
      accessor: 'fromStatus',
      render: (val) => val ? <Badge status={val} /> : <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>-</span>
    },
    {
      header: 'To Status',
      accessor: 'toStatus',
      render: (val) => <Badge status={val} />
    },
    {
      header: 'Comment',
      accessor: 'comment',
      render: (val) => (
        <div style={{
          maxWidth: '300px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          fontSize: '0.875rem',
          color: '#6b7280',
          fontStyle: 'italic'
        }}>
          {val || '-'}
        </div>
      )
    }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        History & Audit Trail
      </h1>

      <Card style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Filter size={20} color="#6b7280" />
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151' }}>Filters</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <Select
            label="Satker"
            value={filters.satkerId}
            onChange={(e) => setFilters({ ...filters, satkerId: e.target.value })}
            options={satkerList.map(s => ({ value: s.id, label: s.name }))}
            placeholder="All Satker"
          />
          <Select
            label="Period"
            value={filters.periodId}
            onChange={(e) => setFilters({ ...filters, periodId: e.target.value })}
            options={periods.map(p => ({ value: p.id, label: p.name }))}
            placeholder="All Periods"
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
      </Card>

      <Card>
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
            Total entries: <strong>{filteredEntries.length}</strong>
          </p>
        </div>
        <Table columns={columns} data={filteredEntries} />
      </Card>
    </div>
  );
};
