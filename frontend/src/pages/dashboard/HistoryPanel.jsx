import React, { useState, useEffect } from 'react';

const HistoryPanel = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // TODO: Fetch history data from backend API
    setHistory([
      { id: 1, action: 'Uploaded file SalesData.xlsx', date: '2025-08-01 10:23' },
      { id: 2, action: 'Viewed dashboard', date: '2025-08-03 15:10' },
    ]);
  }, []);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">History</h3>
      <ul>
        {history.map((item) => (
          <li key={item.id} className="mb-2 border-b pb-2">
            <div>{item.action}</div>
            <div className="text-sm text-gray-600">{item.date}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryPanel;
