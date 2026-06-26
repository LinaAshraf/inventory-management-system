import { useEffect, useState } from 'react';
import { dashboardAPI, reportsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const [kpis, setKpis] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [topClients, setTopClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dashboardAPI.kpis(),
      reportsAPI.revenueByMonth(),
      dashboardAPI.topClientsBySales()
    ])
      .then(([kpisRes, chartRes, clientsRes]) => {
        setKpis(kpisRes.data);
        const revenueData = Array.isArray(chartRes.data) ? chartRes.data : [];
        setChartData(revenueData);
        setTopClients(clientsRes.data || []);
      })
      .catch((err) => {
        console.error('Dashboard data error:', err);
        setChartData([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  const last6Months = (() => {
    if (chartData.length > 0) {
      const sortedData = [...chartData].sort((a, b) => {
        try {
          const dateA = new Date(a.month + '-01');
          const dateB = new Date(b.month + '-01');
          return dateA.getTime() - dateB.getTime();
        } catch (e) {
          return 0;
        }
      });
      
      const last6 = sortedData.slice(-6);
      const result = [];
      const now = new Date();
      
      for (let i = 5; i >= 0; i--) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthKey = monthDate.toISOString().slice(0, 7);
        const monthName = monthDate.toLocaleDateString('en-US', { month: 'short' });
        
        const dataPoint = last6.find(d => d.month === monthKey);
        const revenue = dataPoint ? parseFloat(dataPoint.revenue || 0) : 0;
        const expense = revenue * 0.6;
        const profit = revenue - expense;
        
        result.push({
          month: monthName,
          expense: Math.round(expense),
          profit: Math.round(profit),
        });
      }
      
      return result;
    }
    
    const result = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'short' });
      result.push({
        month: monthName,
        expense: 0,
        profit: 0,
      });
    }
    return result;
  })();
  const maxSales = topClients.length > 0 ? Math.max(...topClients.map(c => c.sales)) : 1;
  const formatSales = (sales) => {
    if (sales >= 1000000) return `${(sales / 1000000).toFixed(1)}M`;
    if (sales >= 1000) return `${(sales / 1000).toFixed(0)}k`;
    return sales.toFixed(0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white dark:text-gray-900 mb-2">
            Welcome {user?.name || 'User'}!
          </h1>
          <p className="text-gray-400 dark:text-gray-600 text-base sm:text-lg">
            Here's your inventory overview
          </p>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-gray-800 dark:bg-gray-200 border border-gray-700 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600 dark:focus:ring-gray-400 focus:border-transparent w-full sm:w-64"
            />
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-600">
              🔍
            </span>
          </div>
          <button className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-gray-800 dark:bg-gray-200 border border-gray-700 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors whitespace-nowrap">
            <span>🛒</span>
            <span className="hidden sm:inline">Cart</span>
          </button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white dark:text-gray-900 mb-4">Overview</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300 relative">
            <div className="absolute top-4 right-4 text-2xl">📦</div>
            <div>
              <p className="text-gray-400 dark:text-gray-600 text-sm font-medium mb-1">Total Products</p>
              <p className="text-4xl font-bold text-white dark:text-gray-900">{kpis?.total_products || 0}</p>
              <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">Active items</p>
            </div>
          </div>

          <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300 relative">
            <div className="absolute top-4 right-4 text-2xl">🛒</div>
            <div>
              <p className="text-gray-400 dark:text-gray-600 text-sm font-medium mb-1">Orders</p>
              <p className="text-4xl font-bold text-white dark:text-gray-900">{kpis?.total_checkouts || 0}</p>
              <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">Total checkouts</p>
            </div>
          </div>

          <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300 relative">
            <div className="absolute top-4 right-4 text-2xl">📊</div>
            <div>
              <p className="text-gray-400 dark:text-gray-600 text-sm font-medium mb-1">Total Stock</p>
              <p className="text-4xl font-bold text-white dark:text-gray-900">{kpis?.total_stock || 0}</p>
              <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">Units available</p>
            </div>
          </div>

          <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300 relative">
            <div className="absolute top-4 right-4 text-2xl">⚠️</div>
            <div>
              <p className="text-gray-400 dark:text-gray-600 text-sm font-medium mb-1">Out of Stock</p>
              <p className="text-4xl font-bold text-white dark:text-gray-900">{kpis?.out_of_stock || 0}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300">
            <h3 className="text-lg font-bold text-white dark:text-gray-900 mb-2">
              Expense vs Profit
            </h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm mb-4">Last 6 months</p>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={last6Months}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="month" 
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF' }}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F3F4F6'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="expense" 
                  stackId="1" 
                  stroke="#6B7280" 
                  fill="#6B7280" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="profit" 
                  stackId="1" 
                  stroke="#9CA3AF" 
                  fill="#9CA3AF" 
                  fillOpacity={0.8}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300">
              <div className="flex items-center space-x-4">
                <span className="text-3xl">👥</span>
                <div>
                  <p className="text-3xl font-bold text-white dark:text-gray-900">{kpis?.total_customers || 0}</p>
                  <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Total Customers</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 dark:bg-gray-100 rounded-lg p-6 border border-gray-700 dark:border-gray-300">
              <h3 className="text-lg font-bold text-white dark:text-gray-900 mb-4">
                Top 10 Stores by Sales
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {topClients.length > 0 ? (
                  topClients.map((client, index) => {
                    const percentage = (client.sales / maxSales) * 100;
                    return (
                      <div key={client.id || index} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-white dark:text-gray-900 text-sm font-medium truncate flex-1">
                            {client.name}
                          </span>
                          <span className="text-gray-400 dark:text-gray-600 text-sm ml-2">
                            {formatSales(client.sales)}
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 dark:bg-gray-300 rounded-full h-2">
                          <div
                            className="bg-white dark:bg-gray-600 h-2 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-gray-500 dark:text-gray-500 text-sm text-center py-4">
                    No sales data available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
