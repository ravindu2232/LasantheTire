'use client';

import React, { useState } from 'react';

export default function TireTableView({ tires }) {
  const [selectedTires, setSelectedTires] = useState({});
  const [serviceCharges, setServiceCharges] = useState({});
  const [showDescription, setShowDescription] = useState({});
  const [showPreview, setShowPreview] = useState(false);

  // Helper function to get tire ID (prioritize sql_id over _id)
  const getTireId = (tire) => {
    return tire.sql_id || tire._id || tire.id;
  };

  // Handle tire selection
  const handleTireSelect = (tireId) => {
    setSelectedTires(prev => ({
      ...prev,
      [tireId]: !prev[tireId]
    }));
  };

  // Handle service charge selection (1500 option)
  const handleServiceChargeSelect = (tireId) => {
    setServiceCharges(prev => ({
      ...prev,
      [tireId]: !prev[tireId]
    }));
  };

  // Toggle description visibility
  const toggleDescription = (tireId) => {
    setShowDescription(prev => ({
      ...prev,
      [tireId]: !prev[tireId]
    }));
  };

  // Calculate totals
  const calculateTotal = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(id => selectedTires[id]);
    
    const tireTotal = selectedTireIds.reduce((sum, tireId) => {
      const tire = tires.find(t => getTireId(t).toString() === tireId);
      return sum + (tire ? tire.price : 0);
    }, 0);

    const serviceTotal = Object.keys(serviceCharges).reduce((sum, tireId) => {
      return sum + (serviceCharges[tireId] ? 1500 : 0);
    }, 0);

    return {
      tireTotal,
      serviceTotal,
      grandTotal: tireTotal + serviceTotal,
      selectedCount: selectedTireIds.length,
      serviceCount: Object.values(serviceCharges).filter(Boolean).length
    };
  };

  // Generate beautiful text message
  const generateTextMessage = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(id => selectedTires[id]);
    
    if (selectedTireIds.length === 0) {
      return '';
    }

    const totals = calculateTotal();
    const currentDate = new Date().toLocaleDateString('en-GB');
    const quoteNumber = `LT-${Date.now().toString().slice(-6)}`;
    
    let message = `🚗 *LASANTHER TIRE INVENTORY* 🚗\n`;
    message += `📋 Quote #${quoteNumber}\n`;
    message += `📅 Date: ${currentDate}\n`;
    message += `${'-'.repeat(35)}\n\n`;
    
    message += `📝 *SELECTED TIRES:*\n\n`;
    
    selectedTireIds.forEach((tireId, index) => {
      const tire = tires.find(t => getTireId(t).toString() === tireId);
      const hasService = serviceCharges[tireId];
      const subtotal = tire.price + (hasService ? 1500 : 0);
      
      message += `${index + 1}️⃣ *${tire.brand} ${tire.model}*\n`;
      message += `   🔸 Size: ${tire.size}\n`;
      message += `   🔸 Condition: ${tire.condition}\n`;
      message += `   🔸 Tire Price: LKR ${tire.price.toLocaleString()}\n`;
      if (hasService) {
        message += `   🔸 Service Charge: LKR 1,500\n`;
      }
      message += `   💰 Subtotal: LKR ${subtotal.toLocaleString()}\n\n`;
    });
    
    message += `${'-'.repeat(35)}\n`;
    message += `📊 *SUMMARY:*\n`;
    message += `   🔢 Selected Tires: ${totals.selectedCount}\n`;
    message += `   🛠️ Service Charges: ${totals.serviceCount}\n`;
    message += `   💵 Tire Total: LKR ${totals.tireTotal.toLocaleString()}\n`;
    message += `   🔧 Service Total: LKR ${totals.serviceTotal.toLocaleString()}\n`;
    message += `${'-'.repeat(35)}\n`;
    message += `💎 *GRAND TOTAL: LKR ${totals.grandTotal.toLocaleString()}*\n\n`;
    
    message += `✨ Thank you for choosing Lasanther Tires!\n`;
    message += `📞 Contact: +94 11 234 5678\n`;
    message += `📧 Email: info@lasanthertires.com\n`;
    message += `🌐 Professional tire solutions for all vehicles`;
    
    return message;
  };

  // Share via WhatsApp
  const shareWhatsApp = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(id => selectedTires[id]);
    
    if (selectedTireIds.length === 0) {
      alert('Please select at least one tire to share');
      return;
    }

    const message = generateTextMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  // Copy text message to clipboard
  const copyToClipboard = async () => {
    const selectedTireIds = Object.keys(selectedTires).filter(id => selectedTires[id]);
    
    if (selectedTireIds.length === 0) {
      alert('Please select at least one tire to copy');
      return;
    }

    const message = generateTextMessage();
    
    try {
      await navigator.clipboard.writeText(message);
      alert('Quote copied to clipboard! You can now paste it anywhere.');
    } catch (err) {
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = message;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        alert('Quote copied to clipboard!');
      } catch (err) {
        alert('Failed to copy to clipboard. Please try again.');
      }
      document.body.removeChild(textArea);
    }
  };

  // Share via native share API (for mobile devices)
  const shareNative = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(id => selectedTires[id]);
    
    if (selectedTireIds.length === 0) {
      alert('Please select at least one tire to share');
      return;
    }

    const message = generateTextMessage();
    
    if (navigator.share) {
      navigator.share({
        title: 'Lasanther Tire Quote',
        text: message,
      }).catch((error) => {
        console.log('Error sharing:', error);
        // Fallback to copy to clipboard
        copyToClipboard();
      });
    } else {
      // Fallback to copy to clipboard
      copyToClipboard();
    }
  };

  // Select all/none functionality
  const selectAll = () => {
    const allSelected = {};
    tires.forEach(tire => {
      allSelected[getTireId(tire)] = true;
    });
    setSelectedTires(allSelected);
  };

  const selectNone = () => {
    setSelectedTires({});
    setServiceCharges({});
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR'
    }).format(price);
  };

  const getConditionColor = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'new': return 'bg-emerald-100 text-emerald-800';
      case 'used': return 'bg-amber-100 text-amber-800';
      case 'refurbished': return 'bg-blue-100 text-blue-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const totals = calculateTotal();

  if (tires.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header Controls */}
      <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
        <div className="space-y-4">
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Selection Controls */}
            <div className="flex gap-2">
              <button
                onClick={selectAll}
                className="flex-1 sm:flex-none px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors"
              >
                Select All
              </button>
              <button
                onClick={selectNone}
                className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-600 text-white rounded-lg hover:bg-slate-700 text-sm font-medium transition-colors"
              >
                Clear
              </button>
            </div>
            
            {/* Share Buttons */}
            <div className="flex gap-2 flex-1 sm:flex-none">
              <button
                onClick={() => setShowPreview(!showPreview)}
                disabled={totals.selectedCount === 0}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
                <span className="hidden sm:inline">{showPreview ? 'Hide Preview' : 'Preview'}</span>
                <span className="sm:hidden">👁️</span>
              </button>

              <button
                onClick={shareWhatsApp}
                disabled={totals.selectedCount === 0}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
                </svg>
                <span className="hidden sm:inline">WhatsApp</span>
                <span className="sm:hidden">💬</span>
              </button>
              
              <button
                onClick={copyToClipboard}
                disabled={totals.selectedCount === 0}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
                <span className="hidden sm:inline">Copy</span>
                <span className="sm:hidden">📋</span>
              </button>

              <button
                onClick={shareNative}
                disabled={totals.selectedCount === 0}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                </svg>
                <span className="hidden sm:inline">Share</span>
                <span className="sm:hidden">📤</span>
              </button>
            </div>
          </div>
          
          {/* Totals Display */}
          {totals.selectedCount > 0 && (
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-sm">
                <div className="text-center">
                  <div className="text-slate-600 text-xs uppercase tracking-wide">Tires</div>
                  <div className="font-semibold text-lg">{totals.selectedCount}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-600 text-xs uppercase tracking-wide">Services</div>
                  <div className="font-semibold text-lg">{totals.serviceCount}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-600 text-xs uppercase tracking-wide">Tire Total</div>
                  <div className="font-semibold">{formatPrice(totals.tireTotal)}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-600 text-xs uppercase tracking-wide">Service Total</div>
                  <div className="font-semibold">{formatPrice(totals.serviceTotal)}</div>
                </div>
                <div className="col-span-2 sm:col-span-1 text-center bg-emerald-50 p-3 rounded-lg">
                  <div className="text-emerald-700 text-xs uppercase tracking-wide font-semibold">Grand Total</div>
                  <div className="font-bold text-xl text-emerald-800">{formatPrice(totals.grandTotal)}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-100 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Select</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Brand</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Model</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Size</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Condition</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Stock</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Price</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Service (+1500)</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tires.map((tire, index) => {
              const tireId = getTireId(tire);
              return (
                <React.Fragment key={tireId}>
                  {/* Main Row */}
                  <tr className={`hover:bg-slate-50 ${selectedTires[tireId] ? 'bg-blue-50' : ''}`}>
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedTires[tireId] || false}
                        onChange={() => handleTireSelect(tireId)}
                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        disabled={tire.stock === 0}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{tire.brand}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-700">{tire.model}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded text-sm">
                        {tire.size}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getConditionColor(tire.condition)}`}>
                        {tire.condition}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className={`text-sm font-medium ${
                        tire.stock === 0 ? 'text-red-600' : 
                        tire.stock <= 5 ? 'text-amber-600' : 
                        'text-emerald-600'
                      }`}>
                        {tire.stock === 0 ? 'Out of Stock' : 
                         tire.stock <= 5 ? `Only ${tire.stock} left` : 
                         `${tire.stock} available`}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-lg text-slate-900">
                        {formatPrice(tire.price)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={serviceCharges[tireId] || false}
                        onChange={() => handleServiceChargeSelect(tireId)}
                        disabled={!selectedTires[tireId] || tire.stock === 0}
                        className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
                      />
                      <span className="ml-2 text-sm text-slate-600">LKR 1,500</span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleDescription(tireId)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        {showDescription[tireId] ? 'Hide' : 'Show'}
                      </button>
                    </td>
                  </tr>

                  {/* Description Row */}
                  {showDescription[tireId] && tire.description && (
                    <tr key={`${tireId}-desc`} className="bg-slate-25">
                      <td colSpan="9" className="px-4 py-3">
                        <div className="bg-slate-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-slate-800 mb-2">Description:</h4>
                          <p className="text-slate-700 text-sm leading-relaxed">{tire.description}</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4 p-4">
        {tires.map((tire) => {
          const tireId = getTireId(tire);
          return (
            <div
              key={tireId}
              className={`bg-white border-2 rounded-xl shadow-sm transition-all ${
                selectedTires[tireId] ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:shadow-md hover:border-slate-300'
              }`}
            >
              {/* Card Header */}
              <div className="p-4 border-b border-slate-100">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Selection Checkbox */}
                    <div className="flex items-center mb-3">
                      <input
                        type="checkbox"
                        checked={selectedTires[tireId] || false}
                        onChange={() => handleTireSelect(tireId)}
                        className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500 mr-3 flex-shrink-0"
                        disabled={tire.stock === 0}
                      />
                      <div className="min-w-0">
                        <h3 className="font-bold text-lg text-slate-900 leading-tight">{tire.brand}</h3>
                        <p className="text-slate-600 font-medium text-base">{tire.model}</p>
                      </div>
                    </div>

                    {/* Key Info Row */}
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <div className="font-mono font-bold text-blue-700 bg-blue-100 px-3 py-1.5 rounded-lg text-base">
                        {tire.size}
                      </div>
                      <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold ${getConditionColor(tire.condition)}`}>
                        {tire.condition}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-slate-900">{formatPrice(tire.price)}</div>
                    <div className="text-sm text-slate-500">per tire</div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-4">
                {/* Stock Status */}
                <div>
                  <div className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                    tire.stock === 0 ? 'bg-red-100 text-red-800' : 
                    tire.stock <= 5 ? 'bg-amber-100 text-amber-800' : 
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      tire.stock === 0 ? 'bg-red-500' : 
                      tire.stock <= 5 ? 'bg-amber-500' : 
                      'bg-emerald-500'
                    }`}></div>
                    {tire.stock === 0 ? 'Out of Stock' : 
                     tire.stock <= 5 ? `Only ${tire.stock} left` : 
                     `${tire.stock} available`}
                  </div>
                </div>

                {/* Service Charge Option */}
                <div className="p-3 bg-slate-50 rounded-lg">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={serviceCharges[tireId] || false}
                      onChange={() => handleServiceChargeSelect(tireId)}
                      disabled={!selectedTires[tireId] || tire.stock === 0}
                      className="w-5 h-5 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 mr-3"
                    />
                    <span className="text-sm font-medium text-slate-700">
                      Add Service Charge (+LKR 1,500)
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => toggleDescription(tireId)}
                    className="flex-1 py-3 px-4 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {showDescription[tireId] ? 'Hide Details' : 'Show Details'}
                  </button>
                  
                  {/* Subtotal Display */}
                  {selectedTires[tireId] && (
                    <div className="flex items-center px-4 py-3 bg-emerald-100 text-emerald-800 rounded-lg">
                      <span className="text-sm font-semibold">
                        Total: {formatPrice(tire.price + (serviceCharges[tireId] ? 1500 : 0))}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Description Section */}
              {showDescription[tireId] && tire.description && (
                <div className="border-t border-slate-100 p-4 bg-slate-50">
                  <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    Description:
                  </h4>
                  <p className="text-slate-700 text-sm leading-relaxed">{tire.description}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Summary */}
      {totals.selectedCount > 0 && (
        <div className="p-4 bg-slate-50 border-t border-slate-200">
          <div className="text-center text-sm text-slate-600">
            {totals.selectedCount} tire{totals.selectedCount !== 1 ? 's' : ''} selected • 
            {totals.serviceCount} service charge{totals.serviceCount !== 1 ? 's' : ''} applied • 
            Total: <span className="font-bold text-emerald-600">{formatPrice(totals.grandTotal)}</span>
          </div>
        </div>
      )}

      {/* Message Preview Modal */}
      {showPreview && totals.selectedCount > 0 && (
        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 bg-slate-100 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
                </svg>
                Message Preview
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="bg-slate-50 rounded-lg p-4 border-l-4 border-green-500">
              <pre className="text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
                {generateTextMessage()}
              </pre>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2 mt-4">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
                Copy Message
              </button>
              <button
                onClick={shareWhatsApp}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
                </svg>
                Send via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}