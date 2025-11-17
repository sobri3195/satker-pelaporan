import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { StatsCard, Card } from '../components/Card';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { formatDate, getSatkerName, getPeriodName, isAssistantRole } from '../utils/helpers';

export const Dashboard = () => {
  const { currentUser } = useAuth();
  const { reports, satkerList, periods, assistants } = useData();
  const navigate = useNavigate();

  const userRole = currentUser?.role;

  const filteredReports = useMemo(() => {
    if (userRole === 'panglima') {
      return reports;
    } else if (isAssistantRole(userRole)) {
      const assistant = assistants.find(a => a.role === userRole);
      const assignedSatkerIds = satkerList
        .filter(s => s.assistantId === assistant?.id)
        .map(s => s.id);
      return reports.filter(r => assignedSatkerIds.includes(r.satkerId));
    } else if (userRole === 'satker') {
      return reports.filter(r => r.satkerId === currentUser?.satkerId);
    }
    return [];
  }, [reports, userRole, assistants, satkerList, currentUser]);

  if (userRole === 'panglima') {
    return <PanglimaDashboard reports={filteredReports} satkerList={satkerList} periods={periods} assistants={assistants} navigate={navigate} />;
  } else if (isAssistantRole(userRole)) {
    return <AssistantDashboard reports={filteredReports} satkerList={satkerList} periods={periods} navigate={navigate} />;
  } else if (userRole === 'satker') {
    return <SatkerDashboard reports={filteredReports} periods={periods} navigate={navigate} />;
  }

  return <div>Loading...</div>;
};

const PanglimaDashboard = ({ reports, satkerList, periods, assistants, navigate }) => {
  const triwulanReports = reports.filter(r => {
    const period = periods.find(p => p.id === r.periodId);
    return period?.type === 'triwulan';
  });

  const semesterReports = reports.filter(r => {
    const period = periods.find(p => p.id === r.periodId);
    return period?.type === 'semester';
  });

  const waitingForPanglima = reports.filter(r => r.status === 'sent-to-panglima');

  const reportsByAssistant = assistants.map(assistant => {
    const assignedSatkerIds = satkerList.filter(s => s.assistantId === assistant.id).map(s => s.id);
    const count = reports.filter(r => assignedSatkerIds.includes(r.satkerId)).length;
    return { name: assistant.name.replace('Asisten ', ''), count };
  });

  const columns = [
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
    { header: 'Title', accessor: 'title' },
    { 
      header: 'Submitted', 
      accessor: 'submittedAt',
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
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        Panglima Dashboard
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatsCard
          title="Total Triwulan Reports"
          value={triwulanReports.length}
          icon={FileText}
          color="#3b82f6"
        />
        <StatsCard
          title="Total Semester Reports"
          value={semesterReports.length}
          icon={FileText}
          color="#8b5cf6"
        />
        <StatsCard
          title="Waiting for Approval"
          value={waitingForPanglima.length}
          icon={Clock}
          color="#f59e0b"
        />
        <StatsCard
          title="Approved Reports"
          value={reports.filter(r => r.status === 'approved-by-panglima').length}
          icon={CheckCircle}
          color="#10b981"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Reports by Assistant
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportsByAssistant}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
            Report Status Overview
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            {[
              { status: 'draft', label: 'Draft' },
              { status: 'submitted-to-assistant', label: 'With Assistant' },
              { status: 'sent-to-panglima', label: 'Awaiting Approval' },
              { status: 'approved-by-panglima', label: 'Approved' },
              { status: 'revision-requested', label: 'Revision Requested' }
            ].map(item => (
              <div key={item.status} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge status={item.status} />
                <span style={{ fontSize: '1.5rem', fontWeight: '600' }}>
                  {reports.filter(r => r.status === item.status).length}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
          Reports Awaiting Panglima Approval
        </h2>
        <Table
          columns={columns}
          data={waitingForPanglima}
          onRowClick={(row) => navigate(`/reports/${row.id}`)}
        />
      </Card>
    </div>
  );
};

const AssistantDashboard = ({ reports, satkerList, periods, navigate }) => {
  const receivedReports = reports.length;
  const waitingForReview = reports.filter(r => 
    r.status === 'submitted-to-assistant' || r.status === 'resubmitted-after-revision'
  );
  const sentToPanglima = reports.filter(r => r.status === 'sent-to-panglima');

  const columns = [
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
    { header: 'Title', accessor: 'title' },
    { 
      header: 'Submitted', 
      accessor: 'submittedAt',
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
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        Assistant Dashboard
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatsCard
          title="Reports Received"
          value={receivedReports}
          icon={FileText}
          color="#3b82f6"
        />
        <StatsCard
          title="Waiting for Review"
          value={waitingForReview.length}
          icon={Clock}
          color="#f59e0b"
        />
        <StatsCard
          title="Sent to Panglima"
          value={sentToPanglima.length}
          icon={TrendingUp}
          color="#10b981"
        />
      </div>

      <Card>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
          Reports Waiting for Review
        </h2>
        <Table
          columns={columns}
          data={waitingForReview}
          onRowClick={(row) => navigate(`/reports/${row.id}`)}
        />
      </Card>
    </div>
  );
};

const SatkerDashboard = ({ reports, periods, navigate }) => {
  const submitted = reports.length;
  const inRevision = reports.filter(r => r.status === 'revision-requested');
  const approved = reports.filter(r => r.status === 'approved-by-panglima');

  const columns = [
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
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#111827' }}>
        Satker Dashboard
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatsCard
          title="Reports Submitted"
          value={submitted}
          icon={FileText}
          color="#3b82f6"
        />
        <StatsCard
          title="In Revision"
          value={inRevision.length}
          icon={Clock}
          color="#f59e0b"
        />
        <StatsCard
          title="Approved by Panglima"
          value={approved.length}
          icon={CheckCircle}
          color="#10b981"
        />
      </div>

      <Card>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
          All Reports
        </h2>
        <Table
          columns={columns}
          data={reports}
          onRowClick={(row) => navigate(`/reports/${row.id}`)}
        />
      </Card>
    </div>
  );
};
