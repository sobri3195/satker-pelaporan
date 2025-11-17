import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { Modal } from '../components/Modal';
import { Input, Select } from '../components/Input';

export const PeriodsPage = () => {
  const { periods, addPeriod, updatePeriod, deletePeriod } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    type: '',
    name: '',
    year: new Date().getFullYear(),
    quarter: '',
    semester: '',
    startDate: '',
    endDate: '',
    status: 'active'
  });

  const handleOpenModal = (period = null) => {
    if (period) {
      setEditingId(period.id);
      setFormData(period);
    } else {
      setEditingId(null);
      setFormData({
        type: '',
        name: '',
        year: new Date().getFullYear(),
        quarter: '',
        semester: '',
        startDate: '',
        endDate: '',
        status: 'active'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...formData };
    if (data.type === 'triwulan') {
      data.quarter = parseInt(data.quarter);
      delete data.semester;
    } else {
      data.semester = parseInt(data.semester);
      delete data.quarter;
    }
    data.year = parseInt(data.year);

    if (editingId) {
      updatePeriod(editingId, data);
    } else {
      addPeriod(data);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this period?')) {
      deletePeriod(id);
    }
  };

  const columns = [
    { 
      header: 'Type', 
      accessor: 'type',
      render: (val) => (
        <span style={{
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px',
          fontSize: '0.875rem',
          fontWeight: '500',
          backgroundColor: val === 'triwulan' ? '#3b82f620' : '#8b5cf620',
          color: val === 'triwulan' ? '#3b82f6' : '#8b5cf6'
        }}>
          {val === 'triwulan' ? 'Triwulan' : 'Semester'}
        </span>
      )
    },
    { header: 'Period Name', accessor: 'name' },
    { header: 'Year', accessor: 'year' },
    { header: 'Start Date', accessor: 'startDate' },
    { header: 'End Date', accessor: 'endDate' },
    { 
      header: 'Status', 
      accessor: 'status',
      render: (val) => (
        <span style={{
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px',
          fontSize: '0.875rem',
          fontWeight: '500',
          backgroundColor: val === 'active' ? '#10b98120' : '#6b728020',
          color: val === 'active' ? '#10b981' : '#6b7280'
        }}>
          {val === 'active' ? 'Active' : 'Closed'}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'id',
      render: (val, row) => (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenModal(row);
            }}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              padding: '0.25rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            <Edit size={18} color="#3b82f6" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(val);
            }}
            style={{
              border: 'none',
              backgroundColor: 'transparent',
              padding: '0.25rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            <Trash2 size={18} color="#ef4444" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#111827' }}>
          Reporting Periods
        </h1>
        <Button icon={Plus} onClick={() => handleOpenModal()}>
          Add Period
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={periods} />
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Edit Period' : 'Add New Period'}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <Select
            label="Period Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            options={[
              { value: 'triwulan', label: 'Triwulan (Quarterly)' },
              { value: 'semester', label: 'Semester' }
            ]}
            required
          />
          <Input
            label="Period Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., TW I 2025 or Semester I 2025"
            required
          />
          <Input
            label="Year"
            type="number"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            required
          />
          {formData.type === 'triwulan' && (
            <Select
              label="Quarter"
              value={formData.quarter}
              onChange={(e) => setFormData({ ...formData, quarter: e.target.value })}
              options={[
                { value: '1', label: 'Quarter 1' },
                { value: '2', label: 'Quarter 2' },
                { value: '3', label: 'Quarter 3' },
                { value: '4', label: 'Quarter 4' }
              ]}
              required
            />
          )}
          {formData.type === 'semester' && (
            <Select
              label="Semester"
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              options={[
                { value: '1', label: 'Semester 1' },
                { value: '2', label: 'Semester 2' }
              ]}
              required
            />
          )}
          <Input
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            required
          />
          <Input
            label="End Date"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            required
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'closed', label: 'Closed' }
            ]}
            required
          />
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
            <Button variant="secondary" onClick={handleCloseModal} type="button">
              Cancel
            </Button>
            <Button type="submit">
              {editingId ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
