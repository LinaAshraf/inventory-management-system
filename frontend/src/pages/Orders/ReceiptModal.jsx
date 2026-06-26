import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { ordersAPI } from '../../services/api';

export default function ReceiptModal({ receiptRef, isOpen, onClose }) {
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && receiptRef) {
      loadReceipt();
    } else {
      setReceipt(null);
      setError(null);
    }
  }, [isOpen, receiptRef]);

  const loadReceipt = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ordersAPI.get(receiptRef);
      setReceipt(response.data);
    } catch (err) {
      setError('Failed to load receipt details');
      console.error('Error loading receipt:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount) => {
    return `${parseFloat(amount || 0).toFixed(2)} EGP`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-32 px-4 animate-fade-in">
      
      <div
        className="fixed inset-0 backdrop-blur-md"
        onClick={onClose}
      />

      
      <div className="relative bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        
        <div className="sticky top-0 bg-gray-800 dark:bg-gray-100 border-b border-gray-700 dark:border-gray-300 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white dark:text-gray-900">
            Receipt Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-gray-900 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        
        <div className="p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-gray-400 dark:text-gray-600">Loading receipt...</div>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 mb-4">
              <p className="text-red-400 dark:text-red-600">{error}</p>
            </div>
          )}

          {receipt && !loading && (
            <div className="space-y-6">
              
              <div className="border-b border-gray-700 dark:border-gray-300 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400 dark:text-gray-600">Receipt Number</span>
                  <span className="text-lg font-bold text-white dark:text-gray-900">
                    {receipt.receipt_ref}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400 dark:text-gray-600">Date</span>
                  <span className="text-sm text-gray-300 dark:text-gray-700">
                    {formatDate(receipt.created_at)}
                  </span>
                </div>
              </div>

              
              {receipt.client && (
                <div className="border-b border-gray-700 dark:border-gray-300 pb-4">
                  <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-600 mb-2 uppercase">
                    Client Information
                  </h3>
                  <div className="space-y-1">
                    <p className="text-white dark:text-gray-900 font-medium">
                      {receipt.client.name}
                    </p>
                    {receipt.client.email && (
                      <p className="text-sm text-gray-300 dark:text-gray-700">
                        {receipt.client.email}
                      </p>
                    )}
                    {receipt.client.phone && (
                      <p className="text-sm text-gray-300 dark:text-gray-700">
                        {receipt.client.phone}
                      </p>
                    )}
                    {receipt.client.address && (
                      <p className="text-sm text-gray-300 dark:text-gray-700">
                        {receipt.client.address}
                      </p>
                    )}
                  </div>
                </div>
              )}

              
              {receipt.user && (
                <div className="border-b border-gray-700 dark:border-gray-300 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400 dark:text-gray-600">Checkout By</span>
                    <span className="text-sm text-white dark:text-gray-900 font-medium">
                      {receipt.user.name}
                    </span>
                  </div>
                </div>
              )}

              
              <div>
                <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-600 mb-3 uppercase">
                  Items
                </h3>
                <div className="space-y-3">
                  {receipt.lines && receipt.lines.length > 0 ? (
                    receipt.lines.map((line, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between py-2 border-b border-gray-700 dark:border-gray-300 last:border-0"
                      >
                        <div className="flex-1">
                          <p className="text-white dark:text-gray-900 font-medium">
                            {line.item_name}
                          </p>
                          <p className="text-sm text-gray-400 dark:text-gray-600">
                            {line.quantity} Ã— {formatCurrency(line.price_each)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white dark:text-gray-900 font-medium">
                            {formatCurrency(line.total_price)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-400 dark:text-gray-600">No items found</p>
                  )}
                </div>
              </div>

              
              <div className="border-t border-gray-700 dark:border-gray-300 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-white dark:text-gray-900">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-white dark:text-gray-900">
                    {formatCurrency(receipt.total)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

