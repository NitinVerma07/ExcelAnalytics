import React from 'react';

const Modal = ({ children, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
        onClick={onClose}
      />
      <div className="fixed bg-white rounded-lg p-6 max-w-md w-full z-50">
        {children}
        <button
          onClick={onClose}
          className="mt-4 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-800"
        >
          Close
        </button>
      </div>
    </>
  );
};

export default Modal;
