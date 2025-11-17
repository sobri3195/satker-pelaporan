import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { Modal } from '../components/Modal';
import { Input, Select } from '../components/Input';

export const SatkerPage = () => {
  const { satkerList, assistants, addSatker, updateSatker, deleteSatker } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: '',
    assistantId: '',
    status: 'active'
  });

  const handleOpenModal = (satker = null) => {
    if (satker) {
      setEditingId(satker.id);
      setFormData(satker);
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        code: '',
        type: '',
        assistantId: '',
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
    if (editingId) {
      updateSatker(editingId, formData);
    } else {
      addSatker(formData);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this Satker?')) {
      deleteSatker(id);
    }
  };

  const columns = [
    { header: 'Code', accessor: 'code' },
    { header: 'Name', accessor: 'name' },
    { header: 'Type', accessor: 'type' },
    { 
      header: 'Assigned Assistant', 
      accessor: 'assistantId',
      render: (val) => assistants.find(a => a.id === val)?.name || '-'
    },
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
          {val === 'active' ? 'Active' : 'Inactive'}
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
          Satker Management
        </h1>
        <Button icon={Plus} onClick={() => handleOpenModal()}>
          Add Satker
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={satkerList} />
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingId ? 'Edit Satker' : 'Add New Satker'}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Satker Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            placeholder="SAT-XXX-001"
            required
          />
          <Input
            label="Satker Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter satker name"
            required
          />
          <Input
            label="Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            placeholder="e.g., Operasional, Logistik"
            required
          />
          <Select
            label="Assigned Assistant"
            value={formData.assistantId}
            onChange={(e) => setFormData({ ...formData, assistantId: parseInt(e.target.value) })}
            options={assistants.map(a => ({ value: a.id, label: a.name }))}
            required
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' }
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
