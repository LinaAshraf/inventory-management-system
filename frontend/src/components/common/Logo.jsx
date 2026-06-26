export default function Logo({ className = '', showText = true }) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <img 
        src="/logo.png" 
        alt="Company Logo" 
        className="h-24 w-auto object-contain"
      />
      {showText && (
        <div className="flex flex-col">
          <span className="text-white font-bold text-lg">Inventory</span>
          <span className="text-gray-400 text-xs">Management System</span>
        </div>
      )}
    </div>
  );
}
