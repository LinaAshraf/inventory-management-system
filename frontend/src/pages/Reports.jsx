import { useEffect, useState } from 'react';
import { reportsAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { FileText } from 'lucide-react';
import axios from 'axios';

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState({ pdf: false });

  useEffect(() => {
    Promise.all([
      reportsAPI.summary(),
      reportsAPI.revenueByMonth(),
      reportsAPI.salesByCategory(),
    ])
      .then(([summaryRes, chartRes, categoryRes]) => {
        setSummary(summaryRes.data);
        const revenueData = Array.isArray(chartRes.data) ? chartRes.data : [];
        setChartData(revenueData);
        
        const categories = Array.isArray(categoryRes.data) ? categoryRes.data : [];
        const colors = ['#4CAF50', '#2196F3', '#FF9800', '#9E9E9E', '#E91E63', '#00BCD4', '#FFC107'];
        const formattedCategories = categories.map((cat, index) => ({
          name: cat.name,
          value: cat.value,
          sales: cat.sales,
          color: colors[index % colors.length],
        }));
        setCategoryData(formattedCategories);
      })
      .catch((err) => {
        console.error('Reports data error:', err);
        setChartData([]);
        setCategoryData([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const calculateGrowth = () => {
    if (chartData.length < 2) return 0;
    const sorted = [...chartData].sort((a, b) => {
      const dateA = new Date(a.month + '-01');
      const dateB = new Date(b.month + '-01');
      return dateA.getTime() - dateB.getTime();
    });
    const lastMonth = parseFloat(sorted[sorted.length - 1]?.revenue || 0);
    const prevMonth = parseFloat(sorted[sorted.length - 2]?.revenue || 0);
    if (prevMonth === 0) return 0;
    return ((lastMonth - prevMonth) / prevMonth) * 100;
  };

  const getChartDataForLast6Months = () => {
    const result = [];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(currentYear, currentMonth - i, 1);
      const monthKey = monthDate.toISOString().slice(0, 7);
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'short' });

      const dataPoint = chartData.find(d => d.month === monthKey);
      const revenue = dataPoint ? parseFloat(dataPoint.revenue || 0) : 0;

      result.push({
        month: monthName,
        revenue: Math.round(revenue),
      });
    }
    return result;
  };

  const last6Months = getChartDataForLast6Months();
  const growth = calculateGrowth();

  const handleExportPdf = async () => {
    try {
      setExporting(prev => ({ ...prev, pdf: true }));
      const response = await reportsAPI.exportPdf();
      
      const link = document.createElement('a');
      link.href = response.data.download_url;
      link.download = 'reports_' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.pdf';
      link.style.display = 'none';
      
      const token = localStorage.getItem('token');
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      try {
        const fileResponse = await fetch(response.data.download_url, {
          method: 'GET',
          headers: headers,
        });
        
        if (!fileResponse.ok) {
          throw new Error(`HTTP ${fileResponse.status}: ${fileResponse.statusText}`);
        }
        
        const blob = await fileResponse.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        
        link.href = blobUrl;
        document.body.appendChild(link);
        link.click();
        
        setTimeout(() => {
          document.body.removeChild(link);
          window.URL.revokeObjectURL(blobUrl);
        }, 100);
      } catch (fetchError) {
        console.warn('Fetch failed, trying direct link:', fetchError);
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
        }, 100);
      }
    } catch (err) {
      console.error('Export PDF error:', err);
      console.error('Error details:', err.response || err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to export PDF. Please try again.';
      alert(errorMessage);
    } finally {
      setExporting(prev => ({ ...prev, pdf: false }));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400 dark:text-gray-600">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white dark:text-gray-900 mb-2">
            Reports
          </h1>
          <p className="text-gray-400 dark:text-gray-600 text-base sm:text-lg">
            Analytics and performance insights
          </p>
        </div>
        <div>
          <button
            onClick={handleExportPdf}
            disabled={exporting.pdf || loading}
            className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base w-full sm:w-auto justify-center"
          >
            <FileText size={18} />
            <span>{exporting.pdf ? 'Exporting...' : 'Export PDF'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400 dark:text-gray-600">Revenue</h3>
            <svg className="w-5 h-5 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white dark:text-gray-900 mb-1">
            {(summary?.revenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} EGP
          </div>
          <div className="flex items-center text-sm">
            <span className={`font-medium ${growth >= 0 ? 'text-green-500 dark:text-green-600' : 'text-red-500 dark:text-red-600'}`}>
              {growth >= 0 ? '+' : ''}{growth.toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400 dark:text-gray-600">Growth</h3>
            <svg className="w-5 h-5 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white dark:text-gray-900 mb-1">
            {growth >= 0 ? '+' : ''}{growth.toFixed(0)}%
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-600">vs last month</div>
        </div>

        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400 dark:text-gray-600">Avg. Order</h3>
            <svg className="w-5 h-5 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white dark:text-gray-900 mb-1">
            {(summary?.avg_order || 0).toFixed(2)} EGP
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-600">Per transaction</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white dark:text-gray-900">Monthly Revenue</h3>
            <p className="text-sm text-gray-400 dark:text-gray-600">Last 6 months performance</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={last6Months}>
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
                  color: '#F3F4F6',
                }}
                formatter={(value) => `${value.toLocaleString()} EGP`}
              />
              <Bar dataKey="revenue" fill="#4CAF50" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white dark:text-gray-900">Sales by Category</h3>
            <p className="text-sm text-gray-400 dark:text-gray-600">Product distribution</p>
          </div>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F3F4F6',
                  }}
                  formatter={(value, name, props) => [
                    `${props.payload.name}: ${props.payload.sales.toLocaleString()} EGP (${value}%)`,
                    'Sales'
                  ]}
                />
                <Legend 
                  wrapperStyle={{ color: '#F3F4F6' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-gray-400 dark:text-gray-600">
              No sales data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
