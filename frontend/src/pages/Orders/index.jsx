import { useState, useEffect } from 'react';
import { ordersAPI } from '../../services/api';
import OrdersList from './OrdersList';
import ReceiptModal from './ReceiptModal';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  useEffect(() => {
    loadOrders();
  }, [currentPage]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.list({
        per_page: 20,
        page: currentPage,
      });
      setOrders(response.data.data || []);
      setTotalPages(response.data.last_page || 1);
    } catch (error) {
      console.error('Error loading orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-white dark:text-gray-900 mb-2">
          Orders
        </h1>
        <p className="text-gray-400 dark:text-gray-600 text-lg">
          View checkout history
        </p>
      </div>

      
      <OrdersList
        orders={orders}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onViewReceipt={(receiptRef) => {
          setSelectedReceipt(receiptRef);
          setIsReceiptModalOpen(true);
        }}
      />

      
      <ReceiptModal
        receiptRef={selectedReceipt}
        isOpen={isReceiptModalOpen}
        onClose={() => {
          setIsReceiptModalOpen(false);
          setSelectedReceipt(null);
        }}
      />
    </div>
  );
}
