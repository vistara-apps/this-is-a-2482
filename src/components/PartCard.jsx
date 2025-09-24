import React, { useState } from 'react';
import { Download, Eye, Wrench, ShoppingCart, Star, FileText } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PartCard = ({ part, onViewDetails, onAddToCart, onRequestManufacturing }) => {
  const [downloading, setDownloading] = useState(false);
  const [requestingQuote, setRequestingQuote] = useState(false);
  const { createSession, isConnected } = usePaymentContext();

  const handleDownload = async (format) => {
    if (!isConnected) {
      alert('Please connect your wallet to download parts');
      return;
    }

    setDownloading(true);
    try {
      await createSession(`$${part.priceUSD}`);
      // Simulate download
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

  const handleManufacturingRequest = async () => {
    setRequestingQuote(true);
    try {
      await onRequestManufacturing(part);
    } finally {
      setRequestingQuote(false);
    }
  };

  return (
    <div className="card hover:shadow-xl transition-all duration-300 group">
      {/* Part Preview Image */}
      <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-700">
        <div className="aspect-video bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
          <FileText size={48} className="text-gray-400" />
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={() => onViewDetails(part)}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent text-white p-2 rounded-full hover:bg-accent/90"
          >
            <Eye size={20} />
          </button>
        </div>
      </div>

      {/* Part Info */}
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-dark-text-primary line-clamp-2 group-hover:text-accent transition-colors">
            {part.name}
          </h3>
          <p className="text-sm text-dark-text-secondary">
            {part.manufacturer} • {part.category}
          </p>
        </div>

        <p className="text-sm text-dark-text-secondary line-clamp-2">
          {part.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {part.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-dark-surface-light text-xs text-dark-text-secondary rounded"
            >
              {tag}
            </span>
          ))}
          {part.tags.length > 3 && (
            <span className="px-2 py-1 bg-dark-surface-light text-xs text-dark-text-secondary rounded">
              +{part.tags.length - 3}
            </span>
          )}
        </div>

        {/* Price and File Size */}
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-accent">
            ${part.priceUSD}
          </span>
          <span className="text-sm text-dark-text-secondary">
            {part.fileSize}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {/* Download Options */}
          <div className="flex space-x-2">
            <button
              onClick={() => handleDownload('STEP')}
              disabled={downloading}
              className="flex-1 btn-primary text-sm py-2 flex items-center justify-center space-x-1"
            >
              <Download size={16} />
              <span>{downloading ? 'Processing...' : 'STEP'}</span>
            </button>
            <button
              onClick={() => handleDownload('IGES')}
              disabled={downloading}
              className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center space-x-1"
            >
              <Download size={16} />
              <span>{downloading ? 'Processing...' : 'IGES'}</span>
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="flex space-x-2">
            <button
              onClick={handleManufacturingRequest}
              disabled={requestingQuote}
              className="flex-1 btn-outline text-sm py-2 flex items-center justify-center space-x-1"
            >
              <Wrench size={16} />
              <span>{requestingQuote ? 'Requesting...' : 'Get Quote'}</span>
            </button>
            <button
              onClick={() => onAddToCart(part)}
              className="btn-secondary p-2 flex items-center justify-center"
            >
              <ShoppingCart size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartCard;