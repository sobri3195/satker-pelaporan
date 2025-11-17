// Mock users for authentication
export const mockUsers = [
  {
    id: 1,
    email: 'panglima@demo',
    password: 'demo123',
    name: 'Panglima (Commander)',
    role: 'panglima'
  },
  {
    id: 2,
    email: 'ops@demo',
    password: 'demo123',
    name: 'Asisten Operasi',
    role: 'asisten-operasi'
  },
  {
    id: 3,
    email: 'komlek@demo',
    password: 'demo123',
    name: 'Asisten Komunikasi dan Elektronik',
    role: 'asisten-komlek'
  },
  {
    id: 4,
    email: 'pers@demo',
    password: 'demo123',
    name: 'Asisten Personel',
    role: 'asisten-personel'
  },
  {
    id: 5,
    email: 'log@demo',
    password: 'demo123',
    name: 'Asisten Logistik',
    role: 'asisten-logistik'
  },
  {
    id: 6,
    email: 'intel@demo',
    password: 'demo123',
    name: 'Asisten Intel',
    role: 'asisten-intel'
  },
  {
    id: 7,
    email: 'satker1@demo',
    password: 'demo123',
    name: 'Satker Jakarta',
    role: 'satker',
    satkerId: 1
  },
  {
    id: 8,
    email: 'satker2@demo',
    password: 'demo123',
    name: 'Satker Bandung',
    role: 'satker',
    satkerId: 2
  },
  {
    id: 9,
    email: 'satker3@demo',
    password: 'demo123',
    name: 'Satker Surabaya',
    role: 'satker',
    satkerId: 3
  }
];

// Mock Assistants
export const mockAssistants = [
  {
    id: 1,
    name: 'Asisten Operasi',
    role: 'asisten-operasi',
    email: 'ops@demo',
    description: 'Menangani laporan operasional'
  },
  {
    id: 2,
    name: 'Asisten Komunikasi dan Elektronik',
    role: 'asisten-komlek',
    email: 'komlek@demo',
    description: 'Menangani laporan komunikasi dan teknologi'
  },
  {
    id: 3,
    name: 'Asisten Personel',
    role: 'asisten-personel',
    email: 'pers@demo',
    description: 'Menangani laporan kepegawaian'
  },
  {
    id: 4,
    name: 'Asisten Logistik',
    role: 'asisten-logistik',
    email: 'log@demo',
    description: 'Menangani laporan logistik dan peralatan'
  },
  {
    id: 5,
    name: 'Asisten Intel',
    role: 'asisten-intel',
    email: 'intel@demo',
    description: 'Menangani laporan intelijen'
  }
];

// Mock Satker (Organizational Units)
export const mockSatker = [
  {
    id: 1,
    name: 'Satker Jakarta',
    code: 'SAT-JKT-001',
    type: 'Operasional',
    assistantId: 1,
    status: 'active'
  },
  {
    id: 2,
    name: 'Satker Bandung',
    code: 'SAT-BDG-002',
    type: 'Logistik',
    assistantId: 4,
    status: 'active'
  },
  {
    id: 3,
    name: 'Satker Surabaya',
    code: 'SAT-SBY-003',
    type: 'Personel',
    assistantId: 3,
    status: 'active'
  },
  {
    id: 4,
    name: 'Satker Medan',
    code: 'SAT-MDN-004',
    type: 'Komunikasi',
    assistantId: 2,
    status: 'active'
  },
  {
    id: 5,
    name: 'Satker Makassar',
    code: 'SAT-MKS-005',
    type: 'Intel',
    assistantId: 5,
    status: 'active'
  },
  {
    id: 6,
    name: 'Satker Denpasar',
    code: 'SAT-DPS-006',
    type: 'Operasional',
    assistantId: 1,
    status: 'active'
  },
  {
    id: 7,
    name: 'Satker Palembang',
    code: 'SAT-PLM-007',
    type: 'Logistik',
    assistantId: 4,
    status: 'active'
  },
  {
    id: 8,
    name: 'Satker Semarang',
    code: 'SAT-SMG-008',
    type: 'Personel',
    assistantId: 3,
    status: 'active'
  }
];

// Mock Reporting Periods
export const mockPeriods = [
  // Triwulan (Quarterly) periods for 2025
  {
    id: 1,
    type: 'triwulan',
    name: 'TW I 2025',
    year: 2025,
    quarter: 1,
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    status: 'active'
  },
  {
    id: 2,
    type: 'triwulan',
    name: 'TW II 2025',
    year: 2025,
    quarter: 2,
    startDate: '2025-04-01',
    endDate: '2025-06-30',
    status: 'active'
  },
  {
    id: 3,
    type: 'triwulan',
    name: 'TW III 2025',
    year: 2025,
    quarter: 3,
    startDate: '2025-07-01',
    endDate: '2025-09-30',
    status: 'active'
  },
  {
    id: 4,
    type: 'triwulan',
    name: 'TW IV 2025',
    year: 2025,
    quarter: 4,
    startDate: '2025-10-01',
    endDate: '2025-12-31',
    status: 'active'
  },
  // Semester periods for 2025
  {
    id: 5,
    type: 'semester',
    name: 'Semester I 2025',
    year: 2025,
    semester: 1,
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    status: 'active'
  },
  {
    id: 6,
    type: 'semester',
    name: 'Semester II 2025',
    year: 2025,
    semester: 2,
    startDate: '2025-07-01',
    endDate: '2025-12-31',
    status: 'active'
  },
  // 2024 periods (closed)
  {
    id: 7,
    type: 'triwulan',
    name: 'TW IV 2024',
    year: 2024,
    quarter: 4,
    startDate: '2024-10-01',
    endDate: '2024-12-31',
    status: 'closed'
  },
  {
    id: 8,
    type: 'semester',
    name: 'Semester II 2024',
    year: 2024,
    semester: 2,
    startDate: '2024-07-01',
    endDate: '2024-12-31',
    status: 'closed'
  }
];

// Mock Reports
export const mockReports = [
  {
    id: 1,
    satkerId: 1,
    periodId: 1,
    title: 'Laporan Operasional TW I 2025',
    summary: 'Ringkasan kegiatan operasional triwulan I',
    activities: 'Pelaksanaan patroli rutin, latihan gabungan, dan operasi keamanan.',
    results: 'Target tercapai 95%, dengan peningkatan efisiensi operasional.',
    attachments: ['dokumen_operasional_tw1.pdf', 'foto_kegiatan.jpg'],
    status: 'approved-by-panglima',
    createdAt: '2025-01-15T10:00:00Z',
    submittedAt: '2025-01-20T14:30:00Z',
    history: [
      {
        timestamp: '2025-01-15T10:00:00Z',
        userId: 7,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      },
      {
        timestamp: '2025-01-20T14:30:00Z',
        userId: 7,
        fromStatus: 'draft',
        toStatus: 'submitted-to-assistant',
        comment: 'Laporan diajukan ke Asisten Operasi'
      },
      {
        timestamp: '2025-01-22T09:15:00Z',
        userId: 2,
        fromStatus: 'submitted-to-assistant',
        toStatus: 'sent-to-panglima',
        comment: 'Disetujui dan diteruskan ke Panglima'
      },
      {
        timestamp: '2025-01-25T11:00:00Z',
        userId: 1,
        fromStatus: 'sent-to-panglima',
        toStatus: 'approved-by-panglima',
        comment: 'Laporan disetujui oleh Panglima'
      }
    ]
  },
  {
    id: 2,
    satkerId: 2,
    periodId: 1,
    title: 'Laporan Logistik TW I 2025',
    summary: 'Laporan pengadaan dan distribusi logistik',
    activities: 'Pengadaan peralatan, distribusi supplies, maintenance equipment.',
    results: 'Semua target pengadaan tercapai 100%.',
    attachments: ['laporan_logistik.pdf'],
    status: 'sent-to-panglima',
    createdAt: '2025-01-18T08:00:00Z',
    submittedAt: '2025-01-25T16:00:00Z',
    history: [
      {
        timestamp: '2025-01-18T08:00:00Z',
        userId: 8,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      },
      {
        timestamp: '2025-01-25T16:00:00Z',
        userId: 8,
        fromStatus: 'draft',
        toStatus: 'submitted-to-assistant',
        comment: 'Diajukan ke Asisten Logistik'
      },
      {
        timestamp: '2025-01-27T10:30:00Z',
        userId: 5,
        fromStatus: 'submitted-to-assistant',
        toStatus: 'sent-to-panglima',
        comment: 'Disetujui dan diteruskan ke Panglima'
      }
    ]
  },
  {
    id: 3,
    satkerId: 3,
    periodId: 1,
    title: 'Laporan Kepegawaian TW I 2025',
    summary: 'Laporan data personel dan kegiatan kepegawaian',
    activities: 'Rekrutmen, pelatihan, promosi, dan mutasi personel.',
    results: 'Rekrutmen 50 personel baru, 30 personel mengikuti pelatihan lanjutan.',
    attachments: ['data_personel.xlsx', 'laporan_pelatihan.pdf'],
    status: 'submitted-to-assistant',
    createdAt: '2025-01-20T09:00:00Z',
    submittedAt: '2025-01-28T11:00:00Z',
    history: [
      {
        timestamp: '2025-01-20T09:00:00Z',
        userId: 9,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      },
      {
        timestamp: '2025-01-28T11:00:00Z',
        userId: 9,
        fromStatus: 'draft',
        toStatus: 'submitted-to-assistant',
        comment: 'Diajukan ke Asisten Personel'
      }
    ]
  },
  {
    id: 4,
    satkerId: 1,
    periodId: 5,
    title: 'Laporan Semester I 2025',
    summary: 'Laporan semester I kegiatan operasional',
    activities: 'Kegiatan semester mencakup operasi rutin dan latihan bersama.',
    results: 'Target operasional tercapai dengan baik.',
    attachments: ['semester_report.pdf'],
    status: 'draft',
    createdAt: '2025-01-29T14:00:00Z',
    history: [
      {
        timestamp: '2025-01-29T14:00:00Z',
        userId: 7,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      }
    ]
  },
  {
    id: 5,
    satkerId: 4,
    periodId: 1,
    title: 'Laporan Komunikasi TW I 2025',
    summary: 'Laporan infrastruktur komunikasi dan IT',
    activities: 'Upgrade jaringan, maintenance server, implementasi sistem baru.',
    results: 'Sistem komunikasi stabil dengan uptime 99.5%.',
    attachments: ['network_report.pdf', 'it_infrastructure.xlsx'],
    status: 'revision-requested',
    createdAt: '2025-01-10T10:00:00Z',
    submittedAt: '2025-01-15T15:00:00Z',
    history: [
      {
        timestamp: '2025-01-10T10:00:00Z',
        userId: 7,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      },
      {
        timestamp: '2025-01-15T15:00:00Z',
        userId: 7,
        fromStatus: 'draft',
        toStatus: 'submitted-to-assistant',
        comment: 'Diajukan ke Asisten Komlek'
      },
      {
        timestamp: '2025-01-18T09:00:00Z',
        userId: 3,
        fromStatus: 'submitted-to-assistant',
        toStatus: 'revision-requested',
        comment: 'Perlu dilengkapi data detail maintenance schedule'
      }
    ]
  },
  {
    id: 6,
    satkerId: 5,
    periodId: 7,
    title: 'Laporan Intel TW IV 2024',
    summary: 'Laporan kegiatan intelijen triwulan IV 2024',
    activities: 'Pengumpulan data, analisis situasi, dan laporan keamanan.',
    results: 'Identifikasi 10 potensi ancaman, semua telah dimitigasi.',
    attachments: ['intel_report_q4.pdf'],
    status: 'approved-by-panglima',
    createdAt: '2024-10-05T08:00:00Z',
    submittedAt: '2024-10-15T10:00:00Z',
    history: [
      {
        timestamp: '2024-10-05T08:00:00Z',
        userId: 9,
        fromStatus: null,
        toStatus: 'draft',
        comment: 'Laporan dibuat'
      },
      {
        timestamp: '2024-10-15T10:00:00Z',
        userId: 9,
        fromStatus: 'draft',
        toStatus: 'submitted-to-assistant',
        comment: 'Diajukan ke Asisten Intel'
      },
      {
        timestamp: '2024-10-18T14:00:00Z',
        userId: 6,
        fromStatus: 'submitted-to-assistant',
        toStatus: 'sent-to-panglima',
        comment: 'Disetujui dan diteruskan ke Panglima'
      },
      {
        timestamp: '2024-10-20T09:00:00Z',
        userId: 1,
        fromStatus: 'sent-to-panglima',
        toStatus: 'approved-by-panglima',
        comment: 'Laporan disetujui'
      }
    ]
  }
];

// Status configuration
export const reportStatuses = [
  { value: 'draft', label: 'Draft', color: '#9ca3af' },
  { value: 'submitted-to-assistant', label: 'Submitted to Assistant', color: '#3b82f6' },
  { value: 'revision-requested', label: 'Revision Requested', color: '#f59e0b' },
  { value: 'sent-to-panglima', label: 'Sent to Panglima', color: '#8b5cf6' },
  { value: 'approved-by-panglima', label: 'Approved by Panglima', color: '#10b981' },
  { value: 'rejected', label: 'Rejected', color: '#ef4444' }
];
