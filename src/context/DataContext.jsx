import { createContext, useContext, useState } from 'react';
import { mockReports, mockSatker, mockPeriods, mockAssistants } from '../data/mockData';

const DataContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [reports, setReports] = useState([...mockReports]);
  const [satkerList, setSatkerList] = useState([...mockSatker]);
  const [periods, setPeriods] = useState([...mockPeriods]);
  const [assistants] = useState([...mockAssistants]);

  const addReport = (report) => {
    const newReport = {
      ...report,
      id: Math.max(...reports.map(r => r.id), 0) + 1,
      createdAt: new Date().toISOString(),
      history: [
        {
          timestamp: new Date().toISOString(),
          userId: report.createdBy,
          fromStatus: null,
          toStatus: 'draft',
          comment: 'Laporan dibuat'
        }
      ]
    };
    setReports([...reports, newReport]);
    return newReport;
  };

  const updateReport = (id, updates) => {
    setReports(reports.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const updateReportStatus = (id, newStatus, comment, userId) => {
    const report = reports.find(r => r.id === id);
    if (!report) return;

    const historyEntry = {
      timestamp: new Date().toISOString(),
      userId,
      fromStatus: report.status,
      toStatus: newStatus,
      comment
    };

    const updates = {
      status: newStatus,
      history: [...report.history, historyEntry]
    };

    if (newStatus === 'submitted-to-assistant' && !report.submittedAt) {
      updates.submittedAt = new Date().toISOString();
    }

    setReports(reports.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteReport = (id) => {
    setReports(reports.filter(r => r.id !== id));
  };

  const addSatker = (satker) => {
    const newSatker = {
      ...satker,
      id: Math.max(...satkerList.map(s => s.id), 0) + 1
    };
    setSatkerList([...satkerList, newSatker]);
    return newSatker;
  };

  const updateSatker = (id, updates) => {
    setSatkerList(satkerList.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSatker = (id) => {
    setSatkerList(satkerList.filter(s => s.id !== id));
  };

  const addPeriod = (period) => {
    const newPeriod = {
      ...period,
      id: Math.max(...periods.map(p => p.id), 0) + 1
    };
    setPeriods([...periods, newPeriod]);
    return newPeriod;
  };

  const updatePeriod = (id, updates) => {
    setPeriods(periods.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePeriod = (id) => {
    setPeriods(periods.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider value={{
      reports,
      satkerList,
      periods,
      assistants,
      addReport,
      updateReport,
      updateReportStatus,
      deleteReport,
      addSatker,
      updateSatker,
      deleteSatker,
      addPeriod,
      updatePeriod,
      deletePeriod
    }}>
      {children}
    </DataContext.Provider>
  );
};
