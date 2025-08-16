import React from 'react';
import Sidebar from './Sidebar';
import { Routes, Route, Navigate } from 'react-router-dom';

import FileSelector from './FileSelector';
import UploadPanel from './UploadPanel';
import ChartSection from './ChartSection';
import HistoryPanel from './HistoryPanel';
import AdminPanel from './AdminPanel';

export const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-grow p-6">
        <Routes>
          <Route path="files" element={<FileSelector />} />
          <Route path="upload" element={<UploadPanel />} />
          <Route path="charts" element={<ChartSection />} />
          <Route path="history" element={<HistoryPanel />} />
          <Route path="admin" element={<AdminPanel />} />
          <Route path="/" element={<Navigate to="files" replace />} />
        </Routes>
      </main>
    </div>
  );
};
