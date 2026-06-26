import { useState } from 'react';
import { useCart } from '../../context/CartContext';

export default function AddToCartModal({ item, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    if (quantity > 0 && quantity <= item.quantity) {
      addToCart(item, quantity);
      onClose();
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
        className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 w-full max-w-md animate-fade-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white dark:text-gray-900">Add to Cart</h2>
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

        <div className="mb-4">
          <p className="text-white dark:text-gray-900 font-medium mb-2">{item.name}</p>
          <p className="text-gray-400 dark:text-gray-600 text-sm">
            Available: {item.quantity} | Price: {parseFloat(item.price || 0).toFixed(2)} EGP
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 dark:text-gray-700 mb-2">
            Quantity
          </label>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 flex items-center justify-center bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              max={item.quantity}
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 1;
                setQuantity(Math.max(1, Math.min(item.quantity, val)));
              }}
              className="w-20 px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
            <button
              onClick={() => setQuantity(Math.min(item.quantity, quantity + 1))}
              disabled={quantity >= item.quantity}
              className="w-10 h-10 flex items-center justify-center bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors disabled:opacity-50"
            >
              +
            </button>
          </div>
          <p className="text-gray-400 dark:text-gray-600 text-xs mt-2">
            Total: {(parseFloat(item.price || 0) * quantity).toFixed(2)} EGP
          </p>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={quantity <= 0 || quantity > item.quantity}
            className="px-6 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

