export default function OrdersList({ orders, loading, currentPage, totalPages, onPageChange, onViewReceipt }) {
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount) => {
    return `${parseFloat(amount || 0).toFixed(2)} EGP`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 dark:text-gray-600">Loading orders...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-12">
        <div className="flex flex-col items-center justify-center space-y-4 animate-fade-in">
          <svg
            className="w-24 h-24 text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p className="text-gray-400 dark:text-gray-600 text-lg">No orders yet</p>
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
                Receipt
              </th>
              <th className="hidden sm:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Items
              </th>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Total
              </th>
              <th className="hidden md:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Date
              </th>
              <th className="hidden lg:table-cell px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Checkout By
              </th>
              <th className="px-3 sm:px-6 py-4 text-left text-xs font-semibold text-white dark:text-gray-900 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700 dark:divide-gray-300">
            {orders.map((order, index) => (
              <tr
                key={order.receipt_ref}
                className="hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'both' }}
              >
                <td className="px-3 sm:px-6 py-4">
                  <button
                    onClick={() => onViewReceipt && onViewReceipt(order.receipt_ref)}
                    className="text-xs sm:text-sm font-medium text-blue-400 dark:text-blue-600 hover:text-blue-300 dark:hover:text-blue-500 transition-colors cursor-pointer underline"
                  >
                    {order.receipt_ref}
                  </button>
                  <div className="sm:hidden text-xs text-gray-400 dark:text-gray-600 mt-1">
                    {order.total_items || 0} items • {formatDate(order.created_at)}
                  </div>
                </td>
                <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700">
                    {order.total_items || 0} items
                  </div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm font-medium text-white dark:text-gray-900">
                    {formatCurrency(order.total)}
                  </div>
                </td>
                <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700">
                    {formatDate(order.created_at)}
                  </div>
                </td>
                <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 dark:text-gray-700 truncate max-w-xs">
                    {order.user_name || 'Unknown'}
                  </div>
                </td>
                <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-500 dark:bg-green-600 text-white">
                    Completed
                  </span>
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
              className="px-4 py-2 bg-gray-700 dark:bg-gray-200 text-white dark:text-gray-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-700 dark:bg-gray-200 text-white dark:text-gray-900 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600 dark:hover:bg-gray-300 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
