import React from 'react';

const Notification = ({ message, type = 'info', onClose }) => {
  if (!message) return null;

  const colors = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
  };

  return (
    <div
      className={`fixed top-4 right-4 text-white px-4 py-2 rounded shadow-md ${colors[type]}`}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-3 font-bold hover:underline"
          aria-label="Close notification"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Notification;
