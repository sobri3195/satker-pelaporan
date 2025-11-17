import { reportStatuses } from '../data/mockData';

export const getStatusColor = (status) => {
  const statusConfig = reportStatuses.find(s => s.value === status);
  return statusConfig?.color || '#9ca3af';
};

export const getStatusLabel = (status) => {
  const statusConfig = reportStatuses.find(s => s.value === status);
  return statusConfig?.label || status;
};

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const isAssistantRole = (role) => {
  return role?.startsWith('asisten-');
};

export const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (value === null || value === undefined) return '';
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const getAssistantName = (assistantId, assistants) => {
  const assistant = assistants.find(a => a.id === assistantId);
  return assistant?.name || '-';
};

export const getSatkerName = (satkerId, satkerList) => {
  const satker = satkerList.find(s => s.id === satkerId);
  return satker?.name || '-';
};

export const getPeriodName = (periodId, periods) => {
  const period = periods.find(p => p.id === periodId);
  return period?.name || '-';
};
