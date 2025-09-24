import React, { useState } from 'react';
import { Send, FileText } from 'lucide-react';
import Modal from './Modal';
import { manufacturingPartners } from '../data/mockData';

const ManufacturingRequestModal = ({ part, isOpen, onClose, onSubmitRequest }) => {
  const [formData, setFormData] = useState({
    quantity: '1',
    material: 'Steel',
    finish: 'Standard',
    tolerance: '±0.1mm',
    requiredFormats: ['STEP'],
    notes: '',
    preferredPartner: ''
  });
  
  const [submitting, setSubmitting] = useState(false);

  const materials = ['Steel', 'Aluminum', 'Stainless Steel', 'Brass', 'Titanium', 'Plastic (ABS)', 'Plastic (PLA)', 'Other'];
  const finishes = ['Standard', 'Anodized', 'Powder Coated', 'Zinc Plated', 'Chrome Plated', 'Black Oxide'];
  const tolerances = ['±0.05mm', '±0.1mm', '±0.2mm', '±0.5mm', 'Standard', 'Custom'];
  const formats = ['STEP', 'IGES', 'STL', 'DWG', 'PDF'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormatToggle = (format) => {
    setFormData(prev => ({
      ...prev,
      requiredFormats: prev.requiredFormats.includes(format)
        ? prev.requiredFormats.filter(f => f !== format)
        : [...prev.requiredFormats, format]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const request = {
        requestID: Date.now(),
        partID: part?.partID,
        partName: part?.name,
        ...formData,
        estimatedCost: calculateEstimatedCost(),
        status: 'pending'
      };
      
      await onSubmitRequest(request);
      onClose();
      
      // Reset form
      setFormData({
        quantity: '1',
        material: 'Steel',
        finish: 'Standard',
        tolerance: '±0.1mm',
        requiredFormats: ['STEP'],
        notes: '',
        preferredPartner: ''
      });
    } catch (error) {
      console.error('Failed to submit request:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const calculateEstimatedCost = () => {
    const basePrice = part?.priceUSD || 10;
    const quantity = parseInt(formData.quantity);
    const materialMultiplier = formData.material === 'Titanium' ? 3 : formData.material === 'Aluminum' ? 1.5 : 2;
    return (basePrice * quantity * materialMultiplier).toFixed(2);
  };

  if (!part) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request Manufacturing Quote" size="large">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Part Info */}
        <div className="p-4 bg-dark-surface-light rounded-lg">
          <div className="flex items-center space-x-3 mb-2">
            <FileText size={20} className="text-accent" />
            <h4 className="font-semibold text-dark-text-primary">{part.name}</h4>
          </div>
          <p className="text-dark-text-secondary text-sm">{part.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Quantity *
            </label>
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={(e) => handleInputChange('quantity', e.target.value)}
              className="w-full input-field"
              required
            />
          </div>

          {/* Material */}
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Material *
            </label>
            <select
              value={formData.material}
              onChange={(e) => handleInputChange('material', e.target.value)}
              className="w-full input-field"
              required
            >
              {materials.map(material => (
                <option key={material} value={material}>{material}</option>
              ))}
            </select>
          </div>

          {/* Finish */}
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Finish
            </label>
            <select
              value={formData.finish}
              onChange={(e) => handleInputChange('finish', e.target.value)}
              className="w-full input-field"
            >
              {finishes.map(finish => (
                <option key={finish} value={finish}>{finish}</option>
              ))}
            </select>
          </div>

          {/* Tolerance */}
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Tolerance
            </label>
            <select
              value={formData.tolerance}
              onChange={(e) => handleInputChange('tolerance', e.target.value)}
              className="w-full input-field"
            >
              {tolerances.map(tolerance => (
                <option key={tolerance} value={tolerance}>{tolerance}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Required Formats */}
        <div>
          <label className="block text-sm font-medium text-dark-text-primary mb-2">
            Required File Formats
          </label>
          <div className="flex flex-wrap gap-2">
            {formats.map(format => (
              <button
                key={format}
                type="button"
                onClick={() => handleFormatToggle(format)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  formData.requiredFormats.includes(format)
                    ? 'bg-accent text-white'
                    : 'bg-dark-surface-light text-dark-text-secondary hover:text-dark-text-primary'
                }`}
              >
                {format}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Partner */}
        <div>
          <label className="block text-sm font-medium text-dark-text-primary mb-2">
            Preferred Manufacturing Partner (Optional)
          </label>
          <select
            value={formData.preferredPartner}
            onChange={(e) => handleInputChange('preferredPartner', e.target.value)}
            className="w-full input-field"
          >
            <option value="">No preference</option>
            {manufacturingPartners.map(partner => (
              <option key={partner.partnerID} value={partner.name}>
                {partner.name} - {partner.services.join(', ')}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-dark-text-primary mb-2">
            Additional Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            rows="3"
            placeholder="Any special requirements, deadlines, or notes..."
            className="w-full input-field resize-none"
          />
        </div>

        {/* Estimated Cost */}
        <div className="p-4 bg-accent bg-opacity-10 border border-accent border-opacity-30 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-dark-text-primary font-medium">Estimated Cost:</span>
            <span className="text-accent font-bold text-lg">${calculateEstimatedCost()}</span>
          </div>
          <p className="text-dark-text-secondary text-sm mt-1">
            *Final cost may vary based on complexity and manufacturing partner
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 btn-primary flex items-center justify-center space-x-2"
          >
            <Send size={18} />
            <span>{submitting ? 'Submitting...' : 'Submit Request'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ManufacturingRequestModal;