export default function ItemsList({ items, loading, onEdit, onDelete, onAddToCart, currentPage, totalPages, onPageChange }) {
  const getStatusColor = (quantity, lowStockThreshold) => {
    if (quantity === 0) return 'bg-red-500 dark:bg-red-600';
    if (quantity <= lowStockThreshold) return 'bg-yellow-500 dark:bg-yellow-600';
    return 'bg-green-500 dark:bg-green-600';
  };

  const getStatusText = (quantity, lowStockThreshold) => {
    if (quantity === 0) return 'Out of Stock';
    if (quantity <= lowStockThreshold) return 'Low Stock';
    return 'In Stock';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 dark:text-gray-600">Loading items...</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-12">
        <div className="flex flex-col items-center justify-center space-y-4 animate-fade-in">
          <div className="text-6xl text-gray-600 dark:text-gray-400">📦</div>
          <p className="text-gray-400 dark:text-gray-600 text-lg">No items found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 overflow-hidden animate-fade-in">
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-700 dark:bg-gray-200">
            <tr>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Item
              </th>
              <th className="hidden md:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Serial Number
              </th>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Quantity
              </th>
              <th className="hidden sm:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Price
              </th>
              <th className="hidden lg:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Supplier
              </th>
              <th className="hidden lg:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Location
              </th>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Status
              </th>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700 dark:divide-gray-300">
            {items.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'both' }}
              >
                <td className="px-3 sm:px-6 py-4">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    {item.image_path ? (
                      <img
                        src={item.image_path}
                        alt={item.name}
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-600 dark:bg-gray-300 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-lg sm:text-xl">📦</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-white dark:text-gray-900 truncate">
                        {item.name}
                      </div>
                      <div className="md:hidden text-xs text-gray-400 dark:text-gray-600">
                        {item.serial_number || 'No SN'}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700">
                    {item.serial_number || '-'}
                  </div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-300 dark:text-gray-700">
                    {item.quantity}
                  </div>
                </td>
                <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700">
                    {parseFloat(item.price || 0).toFixed(2)} EGP
                  </div>
                </td>
                <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700 truncate max-w-xs">
                    {item.supplier_name || '-'}
                  </div>
                </td>
                <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700 truncate max-w-xs">
                    {item.location || '-'}
                  </div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full text-white ${getStatusColor(
                      item.quantity,
                      item.low_stock_threshold
                    )}`}
                  >
                    {getStatusText(item.quantity, item.low_stock_threshold)}
                  </span>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="text-blue-400 dark:text-blue-600 hover:text-blue-300 dark:hover:text-blue-700 transition-colors"
                      aria-label="Edit item"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-400 dark:text-red-600 hover:text-red-300 dark:hover:text-red-700 transition-colors"
                      aria-label="Delete item"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onAddToCart(item)}
                      disabled={item.quantity === 0}
                      className="text-green-400 dark:text-green-600 hover:text-green-300 dark:hover:text-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Add to cart"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-700 dark:border-gray-300 flex items-center justify-between">
          <div className="text-sm text-gray-400 dark:text-gray-600">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-700 dark:bg-gray-300 text-white dark:text-gray-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-400 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
