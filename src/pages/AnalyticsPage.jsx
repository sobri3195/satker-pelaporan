import { useMemo } from 'react';
import { Download } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Card, StatsCard } from '../components/Card';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { exportToCSV } from '../utils/helpers';

export const AnalyticsPage = () => {
  const { reports, satkerList, periods, assistants } = useData();

  const stats = useMemo(() => {
    const total = reports.length;
    const approved = reports.filter(r => r.status === 'approved-by-panglima').length;
    const pending = reports.filter(r => 
      r.status === 'submitted-to-assistant' || r.status === 'sent-to-panglima'
    ).length;
    const revision = reports.filter(r => r.status === 'revision-requested').length;

    return { total, approved, pending, revision };
  }, [reports]);

  const reportsByPeriod = useMemo(() => {
    const periodCounts = {};
    periods.forEach(period => {
      periodCounts[period.name] = reports.filter(r => r.periodId === period.id).length;
    });
    return Object.entries(periodCounts).map(([name, count]) => ({ name, count }));
  }, [reports, periods]);

  const reportsByStatus = useMemo(() => {
    const statusCounts = {
      'Draft': reports.filter(r => r.status === 'draft').length,
      'Submitted': reports.filter(r => r.status === 'submitted-to-assistant').length,
      'With Panglima': reports.filter(r => r.status === 'sent-to-panglima').length,
      'Approved': reports.filter(r => r.status === 'approved-by-panglima').length,
      'Revision': reports.filter(r => r.status === 'revision-requested').length,
      'Rejected': reports.filter(r => r.status === 'rejected').length
    };
    return Object.entries(statusCounts)
      .filter(([, count]) => count > 0)
      .map(([name, value]) => ({ name, value }));
  }, [reports]);

  const reportsByAssistant = useMemo(() => {
    return assistants.map(assistant => {
      const assignedSatkerIds = satkerList.filter(s => s.assistantId === assistant.id).map(s => s.id);
      const total = reports.filter(r => assignedSatkerIds.includes(r.satkerId)).length;
      const approved = reports.filter(r => 
        assignedSatkerIds.includes(r.satkerId) && r.status === 'approved-by-panglima'
      ).length;
      const completionRate = total > 0 ? ((approved / total) * 100).toFixed(1) : '0.0';
      
      return {
        assistant: assistant.name.replace('Asisten ', ''),
        total,
        approved,
        completionRate: `${completionRate}%`
      };
    });
  }, [reports, assistants, satkerList]);

  const reportsBySatker = useMemo(() => {
    return satkerList.map(satker => {
      const satkerReports = reports.filter(r => r.satkerId === satker.id);
      const approved = satkerReports.filter(r => r.status === 'approved-by-panglima').length;
      const assistant = assistants.find(a => a.id === satker.assistantId);
      
      return {
        satker: satker.name,
        total: satkerReports.length,
        approved,
        pending: satkerReports.filter(r => 
          r.status !== 'approved-by-panglima' && r.status !== 'rejected' && r.status !== 'draft'
        ).length,
        assistant: assistant?.name || '-'
      };
    }).sort((a, b) => b.total - a.total);
  }, [reports, satkerList, assistants]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  const handleExportAssistants = () => {
    exportToCSV(reportsByAssistant, 'reports_by_assistant.csv');
  };

  const handleExportSatker = () => {
    exportToCSV(reportsBySatker, 'reports_by_satker.csv');
  };

  const assistantColumns = [
    { header: 'Assistant', accessor: 'assistant' },
    { header: 'Total Reports', accessor: 'total' },
    { header: 'Approved', accessor: 'approved' },
    { header: 'Completion Rate', accessor: 'completionRate' }
  ];

  const satkerColumns = [
    { header: 'Satker', accessor: 'satker' },
    { header: 'Assistant', accessor: 'assistant' },
    { header: 'Total Reports', accessor: 'total' },
    { header: 'Approved', accessor: 'approved' },
    { header: 'Pending', accessor: 'pending' }
  ];

  return (
    <div>
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        Analytics & Reporting
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatsCard title="Total Reports" value={stats.total} color="#3b82f6" />
        <StatsCard title="Approved" value={stats.approved} color="#10b981" />
        <StatsCard title="Pending Review" value={stats.pending} color="#f59e0b" />
        <StatsCard title="In Revision" value={stats.revision} color="#ef4444" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Reports by Period
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportsByPeriod}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Reports by Status
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={reportsByStatus}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {reportsByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>
            Completion Rate by Assistant
          </h2>
          <Button icon={Download} size="sm" onClick={handleExportAssistants}>
            Export CSV
          </Button>
        </div>
        <Table columns={assistantColumns} data={reportsByAssistant} />
      </Card>

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>
            Reports by Satker
          </h2>
          <Button icon={Download} size="sm" onClick={handleExportSatker}>
            Export CSV
          </Button>
        </div>
        <Table columns={satkerColumns} data={reportsBySatker} />
      </Card>
    </div>
  );
};
