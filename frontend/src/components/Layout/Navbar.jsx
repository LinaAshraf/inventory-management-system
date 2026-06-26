export default function Navbar({ sidebarOpen, onToggleSidebar }) {
  return (
    <nav className="bg-gray-900 border-b border-gray-700">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleSidebar}
              className="text-gray-400 hover:text-white p-2 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-white">Inventory System</h1>
          </div>
        </div>
      </div>
    </nav>
  );
}
