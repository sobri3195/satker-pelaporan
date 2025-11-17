# Satker Admin Panel - Demo Mode

A modern, responsive React admin panel for a hierarchical reporting system used by organizational units (Satker).

## 🚀 Features

- **Demo Mode**: No backend, no database - all data stored in-memory
- **Role-Based Access**: 7 different user roles with specific permissions
- **Hierarchical Workflow**: Satker → Assistant → Panglima approval flow
- **Complete CRUD Operations**: Manage Satker, Periods, and Reports
- **Rich Analytics**: Charts and statistics for reporting insights
- **Audit Trail**: Complete history of all status changes
- **Responsive Design**: Works on desktop and tablet devices

## 📋 User Roles

1. **Panglima (Commander)** - Final approval authority
2. **Asisten Operasi** - Operations Assistant
3. **Asisten Komunikasi dan Elektronik** - Communications & Electronics Assistant
4. **Asisten Personel** - Personnel Assistant
5. **Asisten Logistik** - Logistics Assistant
6. **Asisten Intel** - Intelligence Assistant
7. **Satker** - Organizational Unit (report creators)

## 🔐 Demo Login

### Quick Login
Use the quick login buttons on the login page to instantly switch between roles.

### Manual Login
- **Email**: `panglima@demo`, `ops@demo`, `satker1@demo`, etc.
- **Password**: `demo123`

## 🛠 Tech Stack

- **React 18** - UI Framework
- **React Router** - Navigation
- **Recharts** - Charts and visualizations
- **Lucide React** - Icon library
- **Vite** - Build tool

## 📦 Installation

```bash
npm install
```

## 🚀 Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗 Build

```bash
npm run build
```

## 📱 Pages

- **Dashboard** - Role-based overview with statistics and charts
- **Satker Management** - CRUD operations for organizational units
- **Assistants** - View assistant roles and assignments
- **Periods** - Manage Triwulan (Quarterly) and Semester periods
- **Reports** - Create, view, and manage reports
- **History** - Complete audit trail of all changes
- **Analytics** - Charts and statistics with CSV export

## 🔄 Workflow

1. **Satker** creates a report (Draft)
2. **Satker** submits report to assigned Assistant
3. **Assistant** reviews and either:
   - Approves and sends to Panglima
   - Requests revision
4. **Panglima** reviews and either:
   - Gives final approval
   - Rejects the report

## ⚠️ Demo Limitations

- All data is stored in memory
- Page refresh will reset all data to initial mock data
- No file uploads (only file names are stored)
- No persistent authentication

## 📝 License

This is a demo project for educational purposes.
