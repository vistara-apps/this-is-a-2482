import React, { useState } from 'react';
import { Download, Wrench, ShoppingCart, FileText, Info, Package } from 'lucide-react';
import Modal from './Modal';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PartDetailsModal = ({ part, isOpen, onClose, onAddToCart, onRequestManufacturing }) => {
  const [downloading, setDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const { createSession, isConnected } = usePaymentContext();

  if (!part) return null;

  const handleDownload = async (format) => {
    if (!isConnected) {
      alert('Please connect your wallet to download parts');
      return;
    }

    setDownloading(true);
    try {
      await createSession(`$${part.priceUSD}`);
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = format === 'STEP' ? part.downloadURL_STEP : part.downloadURL_IGES;
        link.download = `${part.name.replace(/\s+/g, '_')}.${format.toLowerCase()}`;
        link.click();
        setDownloading(false);
      }, 1000);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Payment failed. Please try again.');
      setDownloading(false);
    }
  };

  const tabs = [
    { id: 'details', label: 'Details', icon: Info },
    { id: 'specifications', label: 'Specifications', icon: Package },
    { id: 'files', label: 'Files', icon: FileText }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={part.name} size="large">
      <div className="space-y-6">
        {/* Part Preview */}
        <div className="aspect-video bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg flex items-center justify-center">
          <FileText size={64} className="text-gray-400" />
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-dark-text-secondary text-sm">Price</p>
            <p className="text-accent font-bold text-lg">${part.priceUSD}</p>
          </div>
          <div className="text-center">
            <p className="text-dark-text-secondary text-sm">Category</p>
            <p className="text-dark-text-primary font-medium">{part.category}</p>
          </div>
          <div className="text-center">
            <p className="text-dark-text-secondary text-sm">Manufacturer</p>
            <p className="text-dark-text-primary font-medium">{part.manufacturer}</p>
          </div>
          <div className="text-center">
            <p className="text-dark-text-secondary text-sm">File Size</p>
            <p className="text-dark-text-primary font-medium">{part.fileSize}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-600">
          <div className="flex space-x-8">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-accent text-accent'
                      : 'border-transparent text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'details' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-dark-text-primary mb-2">Description</h4>
                <p className="text-dark-text-secondary">{part.description}</p>
              </div>
              <div>
                <h4 className="font-semibold text-dark-text-primary mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {part.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-dark-surface-light text-dark-text-secondary rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-dark-surface-light rounded-lg">
                  <h4 className="font-semibold text-dark-text-primary mb-2">Part Number</h4>
                  <p className="text-dark-text-secondary">{part.partID.toString().padStart(6, '0')}</p>
                </div>
                <div className="p-4 bg-dark-surface-light rounded-lg">
                  <h4 className="font-semibold text-dark-text-primary mb-2">Material</h4>
                  <p className="text-dark-text-secondary">Steel (varies by part)</p>
                </div>
                <div className="p-4 bg-dark-surface-light rounded-lg">
                  <h4 className="font-semibold text-dark-text-primary mb-2">Finish</h4>
                  <p className="text-dark-text-secondary">Standard</p>
                </div>
                <div className="p-4 bg-dark-surface-light rounded-lg">
                  <h4 className="font-semibold text-dark-text-primary mb-2">Tolerance</h4>
                  <p className="text-dark-text-secondary">±0.1mm</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'files' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-dark-surface-light rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText size={20} className="text-accent" />
                    <div>
                      <p className="font-medium text-dark-text-primary">STEP File</p>
                      <p className="text-sm text-dark-text-secondary">Industry standard format</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload('STEP')}
                    disabled={downloading}
                    className="btn-primary py-2 px-4 text-sm"
                  >
                    {downloading ? 'Processing...' : 'Download'}
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-dark-surface-light rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText size={20} className="text-accent" />
                    <div>
                      <p className="font-medium text-dark-text-primary">IGES File</p>
                      <p className="text-sm text-dark-text-secondary">Legacy compatibility format</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload('IGES')}
                    disabled={downloading}
                    className="btn-secondary py-2 px-4 text-sm"
                  >
                    {downloading ? 'Processing...' : 'Download'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4 border-t border-gray-600">
          <button
            onClick={() => onRequestManufacturing(part)}
            className="flex-1 btn-outline flex items-center justify-center space-x-2"
          >
            <Wrench size={18} />
            <span>Request Manufacturing</span>
          </button>
          <button
            onClick={() => onAddToCart(part)}
            className="flex-1 btn-secondary flex items-center justify-center space-x-2"
          >
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PartDetailsModal;