import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { checkoutAPI, clientsAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function CartModal({ onClose }) {
  const {
    cartItems,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
  } = useCart();
  const [selectedClient, setSelectedClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [loadingClients, setLoadingClients] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadClients = async () => {
    try {
      setLoadingClients(true);
      const response = await clientsAPI.list({ per_page: 100 });
      setClients(response.data.data || []);
    } catch (err) {
      console.error('Error loading clients:', err);
    } finally {
      setLoadingClients(false);
    }
  };

  const handleCheckout = async () => {
    if (!selectedClient) {
      setError('Please select a client');
      return;
    }

    if (cartItems.length === 0) {
      setError('Cart is empty');
      return;
    }

    setError('');
    setCheckingOut(true);

    try {
      const checkoutData = {
        client_id: selectedClient.id,
        items: cartItems.map(item => ({
          item_id: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await checkoutAPI.checkout(checkoutData);
      clearCart();
      onClose();
      navigate('/orders');
    } catch (err) {
      console.error('Checkout error:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setError(errorMessages.join(', '));
      } else {
        setError('Failed to checkout. Please try again.');
      }
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-32 animate-fade-in"
      style={{
        backdropFilter: 'blur(4px)',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
      }}
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white dark:text-gray-900">Cart / Receipt</h2>
          <button
            onClick={onClose}
            className="text-gray-400 dark:text-gray-600 hover:text-white dark:hover:text-gray-900 transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500 dark:bg-red-600 text-white rounded-lg animate-shake">
            {error}
          </div>
        )}

        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 dark:text-gray-700 mb-2">
            Select Client *
          </label>
          <div className="flex space-x-2">
            <select
              value={selectedClient?.id || ''}
              onChange={(e) => {
                const clientId = parseInt(e.target.value);
                if (clientId) {
                  const client = clients.find(c => c.id === clientId);
                  setSelectedClient(client || null);
                } else {
                  setSelectedClient(null);
                }
              }}
              onFocus={loadClients}
              className="flex-1 px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            >
              <option value="">-- Select Client --</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.name} {client.email ? `(${client.email})` : ''}
                </option>
              ))}
            </select>
            {loadingClients && (
              <div className="flex items-center px-4 text-gray-400 dark:text-gray-600">
                Loading...
              </div>
            )}
          </div>
        </div>

        
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-white dark:text-gray-900 mb-4">Items</h3>
          {cartItems.length === 0 ? (
            <div className="text-center py-8 text-gray-400 dark:text-gray-600">
              <p>Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 bg-gray-700 dark:bg-gray-200 rounded-lg animate-fade-in"
                >
                  <div className="flex-1">
                    <h4 className="text-white dark:text-gray-900 font-medium">{item.name}</h4>
                    <p className="text-gray-400 dark:text-gray-600 text-sm">
                      {parseFloat(item.price || 0).toFixed(2)} EGP each
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-600 dark:bg-gray-300 text-white dark:text-gray-900 rounded hover:bg-gray-500 dark:hover:bg-gray-400 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-12 text-center text-white dark:text-gray-900 font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= (item.quantity || 0)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-600 dark:bg-gray-300 text-white dark:text-gray-900 rounded hover:bg-gray-500 dark:hover:bg-gray-400 transition-colors disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                    <div className="w-24 text-right">
                      <p className="text-white dark:text-gray-900 font-semibold">
                        {(parseFloat(item.price || 0) * item.quantity).toFixed(2)} EGP
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 dark:text-red-600 hover:text-red-300 dark:hover:text-red-700 transition-colors ml-4"
                      aria-label="Remove item"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        
        {cartItems.length > 0 && (
          <div className="border-t border-gray-700 dark:border-gray-300 pt-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-xl font-semibold text-white dark:text-gray-900">Total:</span>
              <span className="text-2xl font-bold text-white dark:text-gray-900">
                {getCartTotal().toFixed(2)} EGP
              </span>
            </div>
          </div>
        )}

        
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
          >
            Close
          </button>
          {cartItems.length > 0 && (
            <button
              onClick={handleCheckout}
              disabled={!selectedClient || checkingOut}
              className="px-6 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {checkingOut ? 'Processing...' : 'Checkout'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

