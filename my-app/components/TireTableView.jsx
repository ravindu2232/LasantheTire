"use client";

import React, { useState } from "react";

export default function TireTableView({ tires = [] }) {
  const [selectedTires, setSelectedTires] = useState({});
  const [serviceCharges1000, setServiceCharges1000] = useState({});
  const [serviceCharges1500, setServiceCharges1500] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");

  // Helper function to get tire ID (prioritize sql_id over _id)
  const getTireId = (tire) => {
    return tire.sql_id || tire._id || tire.id;
  };

  // Handle tire selection
  const handleTireSelect = (tireId) => {
    setSelectedTires((prev) => ({
      ...prev,
      [tireId]: !prev[tireId],
    }));
  };

  // Handle service charge selection (1000 option)
  const handleServiceCharge1000Select = (tireId) => {
    setServiceCharges1000((prev) => ({
      ...prev,
      [tireId]: !prev[tireId],
    }));
  };

  // Handle service charge selection (1500 option)
  const handleServiceCharge1500Select = (tireId) => {
    setServiceCharges1500((prev) => ({
      ...prev,
      [tireId]: !prev[tireId],
    }));
  };

  // Calculate totals
  const calculateTotal = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(
      (id) => selectedTires[id]
    );

    const tireTotal = selectedTireIds.reduce((sum, tireId) => {
      const tire = tires.find((t) => getTireId(t).toString() === tireId);
      return sum + (tire ? tire.price : 0);
    }, 0);

    const service1000Total = Object.keys(serviceCharges1000).reduce((sum, tireId) => {
      return sum + (serviceCharges1000[tireId] ? 1000 : 0);
    }, 0);

    const service1500Total = Object.keys(serviceCharges1500).reduce((sum, tireId) => {
      return sum + (serviceCharges1500[tireId] ? 1500 : 0);
    }, 0);

    const serviceTotal = service1000Total + service1500Total;

    return {
      tireTotal,
      service1000Total,
      service1500Total,
      serviceTotal,
      grandTotal: tireTotal + serviceTotal,
      selectedCount: selectedTireIds.length,
      service1000Count: Object.values(serviceCharges1000).filter(Boolean).length,
      service1500Count: Object.values(serviceCharges1500).filter(Boolean).length,
    };
  };

  // Generate simple text message in the requested format
  const generateTextMessage = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(
      (id) => selectedTires[id]
    );

    if (selectedTireIds.length === 0) {
      return "";
    }

    let message = `Lasantha Tyre Traders\n\n`;

    selectedTireIds.forEach((tireId) => {
      const tire = tires.find((t) => getTireId(t).toString() === tireId);
      const hasService1000 = serviceCharges1000[tireId];
      const hasService1500 = serviceCharges1500[tireId];
      const serviceCharge = (hasService1000 ? 1000 : 0) + (hasService1500 ? 1500 : 0);
      const finalPrice = tire.price + serviceCharge;

      message += `${tire.size}\n`;
      message += `${tire.brand} ${
        tire.model
      }- Rs${finalPrice.toLocaleString()}/=\n\n`;
    });

    message += `Cash price per Tyre`;

    return message;
  };

  // Social media sharing platforms
  const socialPlatforms = [
    {
      id: "whatsapp",
      name: "WhatsApp",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690" />
        </svg>
      ),
      color: "bg-green-500 hover:bg-green-600",
      getUrl: (message) => `https://wa.me/?text=${encodeURIComponent(message)}`,
    },
    {
      id: "telegram",
      name: "Telegram",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
      color: "bg-blue-500 hover:bg-blue-600",
      getUrl: (message) =>
        `https://t.me/share/url?text=${encodeURIComponent(message)}`,
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      color: "bg-blue-600 hover:bg-blue-700",
      getUrl: (message) =>
        `https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(
          message
        )}`,
    },
    {
      id: "twitter",
      name: "Twitter/X",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      color: "bg-black hover:bg-gray-800",
      getUrl: (message) =>
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          message.substring(0, 280)
        )}`,
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: "bg-blue-700 hover:bg-blue-800",
      getUrl: (message) =>
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          window.location.href
        )}&summary=${encodeURIComponent(message.substring(0, 1300))}`,
    },
    {
      id: "email",
      name: "Email",
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "bg-gray-600 hover:bg-gray-700",
      getUrl: (message) =>
        `mailto:?subject=Tire Quote - Lasantha Tyre Traders&body=${encodeURIComponent(
          message
        )}`,
    },
  ];

  // Share to selected platform
  const shareToSocialMedia = (platformId, message = null) => {
    const selectedTireIds = Object.keys(selectedTires).filter(
      (id) => selectedTires[id]
    );

    if (selectedTireIds.length === 0) {
      alert("Please select at least one tire to share");
      return;
    }

    const finalMessage =
      message || (isEditing ? editedMessage : generateTextMessage());
    const platform = socialPlatforms.find((p) => p.id === platformId);

    if (platform) {
      const url = platform.getUrl(finalMessage);
      window.open(url, "_blank");
    }
  };

  // Copy text message to clipboard
  const copyToClipboard = async (message = null) => {
    const selectedTireIds = Object.keys(selectedTires).filter(
      (id) => selectedTires[id]
    );

    if (selectedTireIds.length === 0) {
      alert("Please select at least one tire to copy");
      return;
    }

    const finalMessage =
      message || (isEditing ? editedMessage : generateTextMessage());

    try {
      await navigator.clipboard.writeText(finalMessage);
      alert("Quote copied to clipboard! You can now paste it anywhere.");
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = finalMessage;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
        alert("Quote copied to clipboard!");
      } catch (err) {
        alert("Failed to copy to clipboard. Please try again.");
      }
      document.body.removeChild(textArea);
    }
  };

  // Start editing mode
  const startEditing = () => {
    setEditedMessage(generateTextMessage());
    setIsEditing(true);
  };

  // Cancel editing
  const cancelEditing = () => {
    setIsEditing(false);
    setEditedMessage("");
  };

  // Save edited message
  const saveEditing = () => {
    setIsEditing(false);
  };

  // Reset to original message
  const resetMessage = () => {
    setEditedMessage(generateTextMessage());
  };

  // Share via native share API (for mobile devices)
  const shareNative = () => {
    const selectedTireIds = Object.keys(selectedTires).filter(
      (id) => selectedTires[id]
    );

    if (selectedTireIds.length === 0) {
      alert("Please select at least one tire to share");
      return;
    }

    const message = isEditing ? editedMessage : generateTextMessage();

    if (navigator.share) {
      navigator
        .share({
          title: "Lasantha Tyre Traders Quote",
          text: message,
        })
        .catch((error) => {
          console.log("Error sharing:", error);
          copyToClipboard(message);
        });
    } else {
      copyToClipboard(message);
    }
  };

  // Select all functionality with service charges
  const selectAll = () => {
    const allSelected = {};
    const allService1000 = {};
    const allService1500 = {};
    
    tires.forEach((tire) => {
      const tireId = getTireId(tire);
      allSelected[tireId] = true;
      allService1000[tireId] = true;
      allService1500[tireId] = true;
    });
    
    setSelectedTires(allSelected);
    setServiceCharges1000(allService1000);
    setServiceCharges1500(allService1500);
  };

  // Select all tires and only 1000 service charges
  const selectAll1000Services = () => {
    const allSelected = {};
    const allService1000 = {};
    
    tires.forEach((tire) => {
      const tireId = getTireId(tire);
      allSelected[tireId] = true;
      allService1000[tireId] = true;
    });
    
    setSelectedTires(allSelected);
    setServiceCharges1000(allService1000);
    setServiceCharges1500({});
  };

  // Select all tires and only 1500 service charges
  const selectAll1500Services = () => {
    const allSelected = {};
    const allService1500 = {};
    
    tires.forEach((tire) => {
      const tireId = getTireId(tire);
      allSelected[tireId] = true;
      allService1500[tireId] = true;
    });
    
    setSelectedTires(allSelected);
    setServiceCharges1500(allService1500);
    setServiceCharges1000({});
  };

  const selectNone = () => {
    setSelectedTires({});
    setServiceCharges1000({});
    setServiceCharges1500({});
  };

  const formatPrice = (price) => {
    return `Rs ${price.toLocaleString()}`;
  };

  const totals = calculateTotal();

  if (tires.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Design */}
      <div className="lg:hidden pb-24">
        {/* iOS Style Header */}
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200">
          <div className="max-w-md mx-auto px-4 py-3">
            <h1 className="text-lg font-semibold text-center text-gray-900">
              Tire Inventory
            </h1>

            {/* Selection Controls */}
            <div className="grid grid-cols-2 gap-2 mt-3">
              <button
                onClick={selectAll}
                className="py-2 bg-blue-500 text-white rounded-lg font-medium text-xs active:scale-95 transition-transform"
              >
                Select All Tires
              </button>
              <button
                onClick={selectAll1000Services}
                className="py-2 bg-green-600 text-white rounded-lg font-medium text-xs active:scale-95 transition-transform"
              >
                Select All 1K
              </button>
              <button
                onClick={selectAll1500Services}
                className="py-2 bg-orange-600 text-white rounded-lg font-medium text-xs active:scale-95 transition-transform"
              >
                Select All 1.5K
              </button>
              <button
                onClick={selectNone}
                className="py-2 bg-gray-500 text-white rounded-lg font-medium text-xs active:scale-95 transition-transform"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-md mx-auto px-4 pt-3">
          {/* Tire List - Compact Professional Cards */}
          <div className="space-y-2">
            {tires.map((tire) => {
              const tireId = getTireId(tire);
              const isSelected = selectedTires[tireId];
              const hasService1000 = serviceCharges1000[tireId];
              const hasService1500 = serviceCharges1500[tireId];

              return (
                <div key={tireId} className="relative">
                  {/* Compact Professional Tire Card */}
                  <div
                    className={`bg-white rounded-lg p-3 transition-all ${
                      isSelected
                        ? "ring-1 ring-blue-500 shadow-md"
                        : "shadow-sm border border-gray-100"
                    } ${tire.stock === 0 ? "opacity-60" : ""}`}
                  >
                    {/* Header Row */}
                    <div className="flex items-start gap-3 mb-2">
                      <input
                        type="checkbox"
                        checked={isSelected || false}
                        onChange={() => handleTireSelect(tireId)}
                        disabled={tire.stock === 0}
                        className="w-4 h-4 mt-1 rounded border-2 border-gray-300 text-blue-500 focus:ring-1 focus:ring-blue-500/20"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-gray-900 leading-tight">
                          <span className="text-blue-600">{tire.brand}</span> {tire.model}
                        </h3>
                        <div className="flex items-center justify-between mt-1">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                            {tire.size}
                          </span>
                          <span className="text-xs text-gray-600 font-medium">
                            Stock: {tire.stock}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-red-600">
                          {formatPrice(tire.price)}
                        </div>
                      </div>
                    </div>

                    {/* Service Charges - Only show when selected */}
                    {isSelected && (
                      <div className="mt-3 p-2 bg-gray-50 rounded-lg space-y-2">
                        <div className="text-xs font-semibold text-gray-700 mb-1">Service Options:</div>
                        
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={hasService1000 || false}
                            onChange={() => handleServiceCharge1000Select(tireId)}
                            className="w-3 h-3 rounded border-2 border-gray-300 text-green-500 focus:ring-1 focus:ring-green-500/20"
                          />
                          <span className="text-xs text-gray-700">Service Charge +Rs 1,000</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={hasService1500 || false}
                            onChange={() => handleServiceCharge1500Select(tireId)}
                            className="w-3 h-3 rounded border-2 border-gray-300 text-green-500 focus:ring-1 focus:ring-green-500/20"
                          />
                          <span className="text-xs text-gray-700">Service Charge +Rs 1,500</span>
                        </label>
                      </div>
                    )}

                    {/* Subtotal */}
                    {isSelected && (
                      <div className="mt-2 flex justify-between items-center p-2 bg-blue-50 rounded-lg">
                        <span className="text-xs font-medium text-blue-700">
                          Subtotal
                        </span>
                        <span className="text-sm font-bold text-red-600">
                          {formatPrice(
                            tire.price + 
                            (hasService1000 ? 1000 : 0) + 
                            (hasService1500 ? 1500 : 0)
                          )}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary & Actions for Mobile */}
        {totals.selectedCount > 0 && (
          <>
            {/* Summary Card */}
            <div className="fixed bottom-16 left-4 right-4 z-40">
              <div className="max-w-md mx-auto bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="p-3">
                  <div className="text-center mb-2">
                    <div className="text-xl font-bold text-red-600">
                      {formatPrice(totals.grandTotal)}
                    </div>
                    <div className="text-xs text-gray-500">
                      {totals.selectedCount} tire{totals.selectedCount !== 1 ? "s" : ""} • 
                      {totals.service1000Count + totals.service1500Count} service{totals.service1000Count + totals.service1500Count !== 1 ? "s" : ""}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs bg-gray-50 rounded-lg p-2">
                    <div className="text-center">
                      <div className="text-gray-500">Tires</div>
                      <div className="font-semibold text-xs text-red-600">
                        {formatPrice(totals.tireTotal)}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-500">1K Service</div>
                      <div className="font-semibold text-xs text-red-600">
                        {formatPrice(totals.service1000Total)}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-500">1.5K Service</div>
                      <div className="font-semibold text-xs text-red-600">
                        {formatPrice(totals.service1500Total)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="fixed bottom-4 left-4 right-4 z-40">
              <div className="max-w-md mx-auto">
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => setShowPreview(!showPreview)}
                    className="bg-orange-500 text-white p-2.5 rounded-lg active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 mb-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      ></path>
                    </svg>
                    <span className="text-xs font-medium">Preview</span>
                  </button>

                  <button
                    onClick={() => shareToSocialMedia("whatsapp")}
                    className="bg-green-500 text-white p-2.5 rounded-lg active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 mb-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690" />
                    </svg>
                    <span className="text-xs font-medium">WhatsApp</span>
                  </button>

                  <button
                    onClick={() => copyToClipboard()}
                    className="bg-blue-500 text-white p-2.5 rounded-lg active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 mb-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      ></path>
                    </svg>
                    <span className="text-xs font-medium">Copy</span>
                  </button>

                  <button
                    onClick={shareNative}
                    className="bg-purple-500 text-white p-2.5 rounded-lg active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-4 h-4 mb-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                      ></path>
                    </svg>
                    <span className="text-xs font-medium">Share</span>
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Desktop Design - Compact Table Layout */}
      <div className="hidden lg:block">
        {/* Desktop Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Tire Inventory
                </h1>
                <p className="text-gray-600 text-sm">
                  Select tires and generate quotes
                </p>
              </div>

              {/* Desktop Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={selectAll}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                >
                  Select All Tires
                </button>
                <button
                  onClick={selectAll1000Services}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors text-sm"
                >
                  Select All 1K
                </button>
                <button
                  onClick={selectAll1500Services}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors text-sm"
                >
                  Select All 1.5K
                </button>
                <button
                  onClick={selectNone}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors text-sm"
                >
                  Clear All
                </button>
                {totals.selectedCount > 0 && (
                  <>
                    <button
                      onClick={() => setShowPreview(!showPreview)}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors text-sm"
                    >
                      Preview & Edit
                    </button>
                    <button
                      onClick={() => shareToSocialMedia("whatsapp")}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm"
                    >
                      Share WhatsApp
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Desktop Summary */}
            {totals.selectedCount > 0 && (
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="grid grid-cols-6 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold text-blue-900">
                      {totals.selectedCount}
                    </div>
                    <div className="text-xs text-blue-600">Selected Tires</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-blue-900">
                      {totals.service1000Count}
                    </div>
                    <div className="text-xs text-blue-600">1K Services</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-blue-900">
                      {totals.service1500Count}
                    </div>
                    <div className="text-xs text-blue-600">1.5K Services</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-red-600">
                      {formatPrice(totals.tireTotal)}
                    </div>
                    <div className="text-xs text-blue-600">Tire Total</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-red-600">
                      {formatPrice(totals.serviceTotal)}
                    </div>
                    <div className="text-xs text-blue-600">Service Total</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {formatPrice(totals.grandTotal)}
                    </div>
                    <div className="text-xs text-blue-600">Grand Total</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Compact Table */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Select
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Tire Details
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Size
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Stock
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Price
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Services
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tires.map((tire) => {
                    const tireId = getTireId(tire);
                    const isSelected = selectedTires[tireId];
                    const hasService1000 = serviceCharges1000[tireId];
                    const hasService1500 = serviceCharges1500[tireId];
                    const subtotal = isSelected
                      ? tire.price + 
                        (hasService1000 ? 1000 : 0) + 
                        (hasService1500 ? 1500 : 0)
                      : 0;

                    return (
                      <tr
                        key={tireId}
                        className={`hover:bg-gray-50 transition-colors ${
                          isSelected
                            ? "bg-blue-50 border-l-2 border-l-blue-500"
                            : ""
                        } ${tire.stock === 0 ? "opacity-60" : ""}`}
                      >
                        {/* Select Checkbox */}
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={isSelected || false}
                            onChange={() => handleTireSelect(tireId)}
                            disabled={tire.stock === 0}
                            className="w-4 h-4 rounded border-2 border-gray-300 text-blue-500 focus:ring-1 focus:ring-blue-500/20"
                          />
                        </td>

                        {/* Tire Details */}
                        <td className="py-3 px-4">
                          <div>
                            <div className="font-bold text-gray-900 text-sm">
                              {tire.brand} {tire.model}
                            </div>
                          </div>
                        </td>

                        {/* Size */}
                        <td className="py-3 px-4">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-bold text-sm">
                            {tire.size}
                          </span>
                        </td>

                        {/* Stock */}
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-600">
                            {tire.stock}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="py-3 px-4">
                          <div className="text-lg font-bold text-red-600">
                            {formatPrice(tire.price)}
                          </div>
                        </td>

                        {/* Service Charges */}
                        <td className="py-3 px-4">
                          {isSelected ? (
                            <div className="space-y-1">
                              <label className="flex items-center gap-1 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={hasService1000 || false}
                                  onChange={() =>
                                    handleServiceCharge1000Select(tireId)
                                  }
                                  className="w-3 h-3 rounded border-2 border-gray-300 text-green-500 focus:ring-1 focus:ring-green-500/20"
                                />
                                <span className="text-xs font-medium text-gray-700">
                                  +Rs 1K
                                </span>
                              </label>
                              <label className="flex items-center gap-1 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={hasService1500 || false}
                                  onChange={() =>
                                    handleServiceCharge1500Select(tireId)
                                  }
                                  className="w-3 h-3 rounded border-2 border-gray-300 text-green-500 focus:ring-1 focus:ring-green-500/20"
                                />
                                <span className="text-xs font-medium text-gray-700">
                                  +Rs 1.5K
                                </span>
                              </label>
                            </div>
                          ) : (
                            <span className="text-gray-400 text-sm">-</span>
                          )}
                        </td>

                        {/* Subtotal */}
                        <td className="py-3 px-4">
                          {isSelected ? (
                            <div className="text-lg font-bold text-red-600">
                              {formatPrice(subtotal)}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Desktop Empty State */}
            {tires.length === 0 && (
              <div className="text-center py-8">
                <div className="text-gray-500">No tires available</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && totals.selectedCount > 0 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full h-full lg:max-w-3xl lg:max-h-[80vh] lg:h-auto overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-4 border-b border-gray-200 bg-white flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-800">
                  Quote Preview
                </h3>
                <button
                  onClick={() => setShowPreview(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </button>
              </div>

              {/* Edit Controls */}
              <div className="flex flex-wrap gap-2">
                {!isEditing ? (
                  <button
                    onClick={startEditing}
                    className="px-3 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors text-sm"
                  >
                    Edit Message
                  </button>
                ) : (
                  <>
                    <button
                      onClick={saveEditing}
                      className="px-3 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors text-sm"
                    >
                      Save
                    </button>
                    <button
                      onClick={resetMessage}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                    >
                      Reset
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-3 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
              {/* Message Preview/Editor */}
              <div className="flex-1 p-4 overflow-auto">
                <h4 className="font-semibold text-gray-800 mb-3 text-sm">
                  Message Content
                </h4>
                {isEditing ? (
                  <textarea
                    value={editedMessage}
                    onChange={(e) => setEditedMessage(e.target.value)}
                    className="w-full h-64 lg:h-80 p-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Edit your message here..."
                  />
                ) : (
                  <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed">
                      {editedMessage || generateTextMessage()}
                    </pre>
                  </div>
                )}
              </div>

              {/* Social Media Options */}
              <div className="w-full lg:w-72 bg-gray-50 p-4 border-t lg:border-t-0 lg:border-l border-gray-200 overflow-auto">
                <h4 className="font-semibold text-gray-800 mb-3 text-sm">
                  Share Options
                </h4>

                {/* Quick Actions */}
                <div className="space-y-2 mb-4">
                  <button
                    onClick={() =>
                      copyToClipboard(isEditing ? editedMessage : null)
                    }
                    className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                  >
                    Copy to Clipboard
                  </button>

                  <button
                    onClick={shareNative}
                    className="w-full py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors text-sm"
                  >
                    Device Share
                  </button>
                </div>

                {/* Social Platforms */}
                <div>
                  <h5 className="font-semibold text-gray-700 mb-2 text-sm">
                    Social Platforms
                  </h5>
                  <div className="grid grid-cols-3 gap-2">
                    {socialPlatforms.slice(0, 6).map((platform) => (
                      <button
                        key={platform.id}
                        onClick={() =>
                          shareToSocialMedia(
                            platform.id,
                            isEditing ? editedMessage : null
                          )
                        }
                        className={`${platform.color} text-white p-2 rounded-lg transition-colors flex flex-col items-center justify-center gap-1 hover:scale-105 transform transition-all active:scale-95`}
                        title={platform.name}
                      >
                        {platform.icon}
                        <span className="text-xs font-medium text-center leading-tight">
                          {platform.name.split("/")[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}