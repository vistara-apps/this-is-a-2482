import React from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, size = 'default' }) => {
  if (!isOpen) return null;

  const sizeClasses = {
    default: 'max-w-lg',
    large: 'max-w-2xl',
    xlarge: 'max-w-4xl'
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className={`inline-block align-bottom bg-dark-surface rounded-xl px-6 pt-5 pb-4 text-left overflow-hidden shadow-modal transform transition-all sm:my-8 sm:align-middle ${sizeClasses[size]} sm:w-full sm:p-6`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-dark-text-primary">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="text-dark-text-secondary hover:text-dark-text-primary transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="text-dark-text-primary">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;