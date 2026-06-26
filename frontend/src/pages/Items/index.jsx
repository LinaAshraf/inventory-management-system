import { useState, useEffect } from 'react';
import { itemsAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import ItemsList from './ItemsList';
import ItemForm from './ItemForm';
import CartModal from '../../components/Cart/CartModal';
import AddToCartModal from './AddToCartModal';

export default function Items() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { showCart, setShowCart, getCartItemCount } = useCart();
  const [showAddToCart, setShowAddToCart] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    loadItems();
  }, [searchTerm, currentPage]);

  const loadItems = async () => {
    try {
      setLoading(true);
      const response = await itemsAPI.list({
        search: searchTerm,
        per_page: 20,
        page: currentPage,
      });
      setItems(response.data.data || []);
      setTotalPages(response.data.last_page || 1);
    } catch (error) {
      console.error('Error loading items:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await itemsAPI.delete(id);
        loadItems();
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const handleFormSubmit = () => {
    loadItems();
    handleFormClose();
  };

  const handleAddToCart = (item) => {
    setSelectedItem(item);
    setShowAddToCart(true);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white dark:text-gray-900 mb-2">
            Inventory
          </h1>
          <p className="text-gray-400 dark:text-gray-600 text-base sm:text-lg">
            Manage your stock and products
          </p>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
          <button
            onClick={handleAdd}
            className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg flex-1 sm:flex-initial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="font-medium text-sm sm:text-base">Add Item</span>
          </button>
          <button
            onClick={handleCartClick}
            className="flex items-center justify-center space-x-2 px-3 sm:px-4 py-2 bg-gray-800 dark:bg-gray-200 border border-gray-700 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 transition-all transform hover:scale-105 relative flex-1 sm:flex-initial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="font-medium text-sm sm:text-base">Cart</span>
            {getCartItemCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {getCartItemCount()}
              </span>
            )}
          </button>
        </div>
      </div>

      
      <div className="relative">
        <input
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-gray-800 dark:bg-gray-200 border border-gray-700 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600 dark:focus:ring-gray-400 focus:border-transparent transition-all"
        />
        <svg
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      
      <ItemsList
        items={items}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAddToCart={handleAddToCart}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      
      {showForm && (
        <ItemForm
          item={editingItem}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
        />
      )}

      
      {showAddToCart && selectedItem && (
        <AddToCartModal
          item={selectedItem}
          onClose={() => {
            setShowAddToCart(false);
            setSelectedItem(null);
          }}
        />
      )}

      
      {showCart && (
        <CartModal
          onClose={() => setShowCart(false)}
        />
      )}
    </div>
  );
}
