"use client";

import React, { useState } from "react";

export default function TireTableView({ tires = [] }) {
  const [selectedTires, setSelectedTires] = useState({});
  const [serviceCharges, setServiceCharges] = useState({});
  const [showDescription, setShowDescription] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("whatsapp");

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

  // Handle service charge selection (1500 option)
  const handleServiceChargeSelect = (tireId) => {
    setServiceCharges((prev) => ({
      ...prev,
      [tireId]: !prev[tireId],
    }));
  };

  // Toggle description visibility
  const toggleDescription = (tireId) => {
    setShowDescription((prev) => ({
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

    const serviceTotal = Object.keys(serviceCharges).reduce((sum, tireId) => {
      return sum + (serviceCharges[tireId] ? 1500 : 0);
    }, 0);

    return {
      tireTotal,
      serviceTotal,
      grandTotal: tireTotal + serviceTotal,
      selectedCount: selectedTireIds.length,
      serviceCount: Object.values(serviceCharges).filter(Boolean).length,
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
      const hasService = serviceCharges[tireId];
      const finalPrice = tire.price + (hasService ? 1500 : 0);

      message += `${tire.size}\n`;
      message += `${tire.brand} ${
        tire.model
      }- ${finalPrice.toLocaleString()}/=\n\n`;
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
      id: "messenger",
      name: "Messenger",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.374 0 0 4.975 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.626 0 12-4.974 12-11.111C24 4.975 18.626 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.13 3.26L19.764 8l-6.573 6.963z" />
        </svg>
      ),
      color: "bg-blue-500 hover:bg-blue-600",
      getUrl: (message) =>
        `fb-messenger://share/?text=${encodeURIComponent(message)}`,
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
    {
      id: "sms",
      name: "SMS",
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
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
      color: "bg-green-600 hover:bg-green-700",
      getUrl: (message) => `sms:?body=${encodeURIComponent(message)}`,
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
      // Fallback for browsers that don't support clipboard API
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
          // Fallback to copy to clipboard
          copyToClipboard(message);
        });
    } else {
      // Fallback to copy to clipboard
      copyToClipboard(message);
    }
  };

  // Select all/none functionality
  const selectAll = () => {
    const allSelected = {};
    tires.forEach((tire) => {
      allSelected[getTireId(tire)] = true;
    });
    setSelectedTires(allSelected);
  };

  const selectNone = () => {
    setSelectedTires({});
    setServiceCharges({});
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
    }).format(price);
  };

  const getConditionColor = (condition) => {
    switch (condition?.toLowerCase()) {
      case "new":
        return "bg-green-500/10 text-green-700 border-green-200";
      case "used":
        return "bg-orange-500/10 text-orange-700 border-orange-200";
      case "refurbished":
        return "bg-blue-500/10 text-blue-700 border-blue-200";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200";
    }
  };

  const getStockBadgeColor = (stock) => {
    if (stock === 0) return "bg-red-100 text-red-800";
    if (stock <= 5) return "bg-orange-100 text-orange-800";
    return "bg-green-100 text-green-800";
  };

  const totals = calculateTotal();

  if (tires.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Design */}
      <div className="lg:hidden pb-24">
        {/* iOS Style Header */}
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200">
          <div className="max-w-md mx-auto px-4 py-4">
            <h1 className="text-xl font-semibold text-center text-gray-900">
              Tire Inventory
            </h1>

            {/* Selection Controls */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={selectAll}
                className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
              >
                Select All
              </button>
              <button
                onClick={selectNone}
                className="flex-1 py-3 bg-gray-500 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-md mx-auto px-4 pt-4">
          {/* Tire List */}
          <div className="space-y-3">
            {tires.map((tire) => {
              const tireId = getTireId(tire);
              const isSelected = selectedTires[tireId];
              const hasService = serviceCharges[tireId];

              return (
                <div key={tireId} className="relative">
                  {/* Main Tire Card */}
                  <div
                    className={`bg-white rounded-2xl p-4 transition-all ${
                      isSelected
                        ? "ring-2 ring-blue-500 shadow-lg transform scale-[1.02]"
                        : "shadow-sm border border-gray-100"
                    } ${tire.stock === 0 ? "opacity-60" : ""}`}
                  >
                    {/* Selection Checkbox */}
                    <div className="flex items-start gap-4 mb-3">
                      <div className="flex-shrink-0 pt-1">
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={isSelected || false}
                            onChange={() => handleTireSelect(tireId)}
                            disabled={tire.stock === 0}
                            className="w-6 h-6 rounded-full border-2 border-gray-300 text-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                          />
                          {isSelected && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <svg
                                className="w-4 h-4 text-white"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                          {tire.brand}
                        </h3>
                        <p className="text-gray-600 font-medium">
                          {tire.model}
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-900">
                          {formatPrice(tire.price)}
                        </div>
                      </div>
                    </div>

                    {/* Tire Details */}
                    <div className="space-y-3">
                      {/* Size & Condition */}
                      <div className="flex gap-2">
                        <div className="bg-blue-50 px-3 py-2 rounded-lg">
                          <span className="text-sm font-mono font-semibold text-blue-700">
                            {tire.size}
                          </span>
                        </div>
                        <div
                          className={`px-3 py-2 rounded-lg border ${getConditionColor(
                            tire.condition
                          )}`}
                        >
                          <span className="text-sm font-semibold">
                            {tire.condition}
                          </span>
                        </div>
                      </div>

                      {/* Stock Status */}
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            tire.stock === 0
                              ? "bg-red-500"
                              : tire.stock <= 5
                              ? "bg-orange-500"
                              : "bg-green-500"
                          }`}
                        ></div>
                        <span
                          className={`text-sm font-medium ${
                            tire.stock === 0
                              ? "text-red-600"
                              : tire.stock <= 5
                              ? "text-orange-600"
                              : "text-green-600"
                          }`}
                        >
                          {tire.stock === 0
                            ? "Out of Stock"
                            : tire.stock <= 5
                            ? `Only ${tire.stock} left`
                            : `${tire.stock} available`}
                        </span>
                      </div>
                    </div>

                    {/* Service Charge Option */}
                    {isSelected && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-xl">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={hasService || false}
                            onChange={() => handleServiceChargeSelect(tireId)}
                            className="w-5 h-5 rounded border-2 border-gray-300 text-green-500 focus:ring-2 focus:ring-green-500/20"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-medium text-gray-700">
                              Service Charge
                            </span>
                            <div className="text-xs text-gray-500">
                              +LKR 1,500
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-green-600">
                            {hasService ? "+1,500" : ""}
                          </span>
                        </label>
                      </div>
                    )}

                    {/* Subtotal for selected items */}
                    {isSelected && (
                      <div className="mt-4 flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                        <span className="text-sm font-medium text-blue-700">
                          Subtotal
                        </span>
                        <span className="text-lg font-bold text-blue-900">
                          {formatPrice(tire.price + (hasService ? 1500 : 0))}
                        </span>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => toggleDescription(tireId)}
                        className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium active:scale-95 transition-transform"
                      >
                        {showDescription[tireId]
                          ? "Hide Details"
                          : "Show Details"}
                      </button>
                    </div>
                  </div>

                  {/* Description Panel */}
                  {showDescription[tireId] && tire.description && (
                    <div className="mt-2 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                      <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-blue-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          ></path>
                        </svg>
                        Description
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {tire.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary & Actions for Mobile */}
        {totals.selectedCount > 0 && (
          <>
            {/* Summary Card */}
            <div className="fixed bottom-20 left-4 right-4 z-40">
              <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="p-4">
                  <div className="text-center mb-3">
                    <div className="text-2xl font-bold text-gray-900">
                      {formatPrice(totals.grandTotal)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {totals.selectedCount} tire
                      {totals.selectedCount !== 1 ? "s" : ""} •
                      {totals.serviceCount} service
                      {totals.serviceCount !== 1 ? "s" : ""}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-gray-50 rounded-xl p-3">
                    <div className="text-center">
                      <div className="text-gray-500">Tires</div>
                      <div className="font-semibold">
                        {formatPrice(totals.tireTotal)}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-500">Services</div>
                      <div className="font-semibold">
                        {formatPrice(totals.serviceTotal)}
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
                    className="bg-orange-500 text-white p-3 rounded-xl active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mb-1"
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
                    className="bg-green-500 text-white p-3 rounded-xl active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mb-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690" />
                    </svg>
                    <span className="text-xs font-medium">WhatsApp</span>
                  </button>

                  <button
                    onClick={() => copyToClipboard()}
                    className="bg-blue-500 text-white p-3 rounded-xl active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mb-1"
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
                    className="bg-purple-500 text-white p-3 rounded-xl active:scale-95 transition-all flex flex-col items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mb-1"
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

      {/* Desktop Design - Table Layout */}
      <div className="hidden lg:block">
        {/* Desktop Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Tire Inventory
                </h1>
                <p className="text-gray-600 mt-1">
                  Select tires and generate quotes
                </p>
              </div>

              {/* Desktop Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={selectAll}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={selectNone}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Clear All
                </button>
                {totals.selectedCount > 0 && (
                  <>
                    <button
                      onClick={() => setShowPreview(!showPreview)}
                      className="px-6 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors"
                    >
                      Preview & Edit
                    </button>
                    <button
                      onClick={() => shareToSocialMedia("whatsapp")}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Share WhatsApp
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Desktop Summary */}
            {totals.selectedCount > 0 && (
              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <div className="grid grid-cols-5 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">
                      {totals.selectedCount}
                    </div>
                    <div className="text-sm text-blue-600">Selected Tires</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">
                      {totals.serviceCount}
                    </div>
                    <div className="text-sm text-blue-600">Service Charges</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">
                      {formatPrice(totals.tireTotal)}
                    </div>
                    <div className="text-sm text-blue-600">Tire Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-900">
                      {formatPrice(totals.serviceTotal)}
                    </div>
                    <div className="text-sm text-blue-600">Service Total</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-900">
                      {formatPrice(totals.grandTotal)}
                    </div>
                    <div className="text-sm text-blue-600">Grand Total</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Table */}
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Select
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Tire Details
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Size
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Condition
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Stock
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Price
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Service
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Subtotal
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tires.map((tire, index) => {
                    const tireId = getTireId(tire);
                    const isSelected = selectedTires[tireId];
                    const hasService = serviceCharges[tireId];
                    const subtotal = isSelected
                      ? tire.price + (hasService ? 1500 : 0)
                      : 0;

                    return (
                      <React.Fragment key={tireId}>
                        <tr
                          className={`hover:bg-gray-50 transition-colors ${
                            isSelected
                              ? "bg-blue-50 border-l-4 border-l-blue-500"
                              : ""
                          } ${tire.stock === 0 ? "opacity-60" : ""}`}
                        >
                          {/* Select Checkbox */}
                          <td className="py-4 px-6">
                            <input
                              type="checkbox"
                              checked={isSelected || false}
                              onChange={() => handleTireSelect(tireId)}
                              disabled={tire.stock === 0}
                              className="w-5 h-5 rounded border-2 border-gray-300 text-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            />
                          </td>

                          {/* Tire Details */}
                          <td className="py-4 px-6">
                            <div>
                              <div className="font-semibold text-gray-900 text-lg">
                                {tire.brand}
                              </div>
                              <div className="text-gray-600 font-medium">
                                {tire.model}
                              </div>
                              {tire.description && (
                                <div className="text-sm text-gray-500 mt-1 max-w-xs truncate">
                                  {tire.description}
                                </div>
                              )}
                            </div>
                          </td>

                          {/* Size */}
                          <td className="py-4 px-6">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg font-mono text-sm font-semibold">
                              {tire.size}
                            </span>
                          </td>

                          {/* Condition */}
                          <td className="py-4 px-6">
                            <span
                              className={`px-3 py-1 rounded-lg text-sm font-semibold border ${getConditionColor(
                                tire.condition
                              )}`}
                            >
                              {tire.condition}
                            </span>
                          </td>

                          {/* Stock */}
                          <td className="py-4 px-6">
                            <span
                              className={`px-3 py-1 rounded-lg text-sm font-semibold ${getStockBadgeColor(
                                tire.stock
                              )}`}
                            >
                              {tire.stock === 0
                                ? "Out of Stock"
                                : tire.stock <= 5
                                ? `${tire.stock} left`
                                : `${tire.stock} available`}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="py-4 px-6">
                            <div className="text-lg font-bold text-gray-900">
                              {formatPrice(tire.price)}
                            </div>
                          </td>

                          {/* Service Charge */}
                          <td className="py-4 px-6">
                            {isSelected ? (
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={hasService || false}
                                  onChange={() =>
                                    handleServiceChargeSelect(tireId)
                                  }
                                  className="w-4 h-4 rounded border-2 border-gray-300 text-green-500 focus:ring-2 focus:ring-green-500/20"
                                />
                                <span className="text-sm font-medium text-gray-700">
                                  +LKR 1,500
                                </span>
                              </label>
                            ) : (
                              <span className="text-gray-400 text-sm">-</span>
                            )}
                          </td>

                          {/* Subtotal */}
                          <td className="py-4 px-6">
                            {isSelected ? (
                              <div className="text-lg font-bold text-green-600">
                                {formatPrice(subtotal)}
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="py-4 px-6">
                            <button
                              onClick={() => toggleDescription(tireId)}
                              className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              {showDescription[tireId]
                                ? "Hide Details"
                                : "View Details"}
                            </button>
                          </td>
                        </tr>

                        {/* Expanded Description Row */}
                        {showDescription[tireId] && tire.description && (
                          <tr className="bg-gray-50">
                            <td colSpan="9" className="py-4 px-6">
                              <div className="bg-white rounded-lg p-4 border border-gray-200">
                                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                  <svg
                                    className="w-4 h-4 text-blue-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth="2"
                                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    ></path>
                                  </svg>
                                  Detailed Description
                                </h4>
                                <p className="text-gray-700 leading-relaxed">
                                  {tire.description}
                                </p>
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

            {/* Desktop Empty State */}
            {tires.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg">No tires available</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Preview Modal with Smaller Social Media Buttons */}
      {showPreview && totals.selectedCount > 0 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full h-full lg:max-w-4xl lg:max-h-[90vh] lg:h-auto overflow-hidden shadow-2xl flex flex-col">
            {/* Modal Header */}
            <div className="p-4 lg:p-6 border-b border-gray-200 bg-white flex-shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 lg:gap-4">
                  <h3 className="text-lg lg:text-xl font-bold text-gray-800">
                    Quote Preview
                  </h3>
                  {isEditing && (
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs lg:text-sm font-medium">
                      Editing
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setShowPreview(false)}
                  className="w-8 h-8 lg:w-10 lg:h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <svg
                    className="w-4 h-4 lg:w-5 lg:h-5 text-gray-600"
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
                    className="flex-1 lg:flex-none px-3 lg:px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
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
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      ></path>
                    </svg>
                    <span className="hidden sm:inline">Edit Message</span>
                    <span className="sm:hidden">Edit</span>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={saveEditing}
                      className="flex-1 lg:flex-none px-3 lg:px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2 text-sm"
                    >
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
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                      <span className="hidden sm:inline">Save</span>
                    </button>
                    <button
                      onClick={resetMessage}
                      className="flex-1 lg:flex-none px-3 lg:px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                    >
                      <span className="hidden sm:inline">Reset</span>
                      <span className="sm:hidden">↻</span>
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="flex-1 lg:flex-none px-3 lg:px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors text-sm"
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
              <div className="flex-1 p-4 lg:p-6 overflow-auto">
                <h4 className="font-semibold text-gray-800 mb-3 lg:mb-4 text-sm lg:text-base">
                  Message Content
                </h4>
                {isEditing ? (
                  <textarea
                    value={editedMessage}
                    onChange={(e) => setEditedMessage(e.target.value)}
                    className="w-full h-64 lg:h-96 p-3 lg:p-4 border border-gray-300 rounded-lg font-mono text-xs lg:text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Edit your message here..."
                    autoFocus
                  />
                ) : (
                  <div className="bg-gray-50 rounded-xl p-4 lg:p-6 border-l-4 border-green-500">
                    <pre className="text-xs lg:text-sm text-gray-700 whitespace-pre-wrap font-mono leading-relaxed">
                      {editedMessage || generateTextMessage()}
                    </pre>
                  </div>
                )}

                {/* Mobile Message Stats */}
                <div className="lg:hidden mt-4 p-3 bg-gray-100 rounded-lg">
                  <h6 className="font-semibold text-gray-700 mb-2 text-sm">
                    Message Stats
                  </h6>
                  <div className="text-xs text-gray-600 grid grid-cols-3 gap-4">
                    <div>
                      Chars:{" "}
                      {
                        (isEditing ? editedMessage : generateTextMessage())
                          .length
                      }
                    </div>
                    <div>
                      Words:{" "}
                      {
                        (isEditing ? editedMessage : generateTextMessage())
                          .split(/\s+/)
                          .filter((word) => word.length > 0).length
                      }
                    </div>
                    <div>
                      Lines:{" "}
                      {
                        (isEditing
                          ? editedMessage
                          : generateTextMessage()
                        ).split("\n").length
                      }
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Options - Smaller Buttons */}
              <div className="w-full lg:w-80 bg-gray-50 p-4 lg:p-6 border-t lg:border-t-0 lg:border-l border-gray-200 overflow-auto">
                <h4 className="font-semibold text-gray-800 mb-3 lg:mb-4 text-sm lg:text-base">
                  Share Options
                </h4>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-3 mb-4 lg:mb-6">
                  <button
                    onClick={() =>
                      copyToClipboard(isEditing ? editedMessage : null)
                    }
                    className="py-2.5 lg:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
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
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      ></path>
                    </svg>
                    Copy to Clipboard
                  </button>

                  <button
                    onClick={shareNative}
                    className="py-2.5 lg:py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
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
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                      ></path>
                    </svg>
                    Device Share
                  </button>
                </div>

                {/* Social Media Platforms - Smaller Buttons */}
                <div>
                  <h5 className="font-semibold text-gray-700 mb-3 text-sm lg:text-base">
                    Social Platforms
                  </h5>
                  <div className="grid grid-cols-4 lg:grid-cols-3 gap-2">
                    {socialPlatforms.map((platform) => (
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
                        <span className="text-xs font-medium text-center leading-tight hidden lg:block">
                          {platform.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Desktop Message Stats */}
                <div className="hidden lg:block mt-6 p-4 bg-white rounded-lg border border-gray-200">
                  <h6 className="font-semibold text-gray-700 mb-2">
                    Message Stats
                  </h6>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>
                      Characters:{" "}
                      {
                        (isEditing ? editedMessage : generateTextMessage())
                          .length
                      }
                    </div>
                    <div>
                      Words:{" "}
                      {
                        (isEditing ? editedMessage : generateTextMessage())
                          .split(/\s+/)
                          .filter((word) => word.length > 0).length
                      }
                    </div>
                    <div>
                      Lines:{" "}
                      {
                        (isEditing
                          ? editedMessage
                          : generateTextMessage()
                        ).split("\n").length
                      }
                    </div>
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
