import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    company: '',
  });
  const [passwordData, setPasswordData] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  });
  const [emailData, setEmailData] = useState({
    alert_email: '',
    sender_email: '',
    mail_password: '',
  });
  const [notifications, setNotifications] = useState({
    push_notifications: false,
    low_stock_alerts_enabled: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showGuide, setShowGuide] = useState(false);
  const [activeSection, setActiveSection] = useState('profile'); // 'profile', 'password', 'email'

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        company: '', // Company field doesn't exist in backend, keeping for UI
      });
      setEmailData({
        alert_email: user.alert_email || '',
        sender_email: user.sender_email || '',
        mail_password: '', // Don't show existing password
      });
      setNotifications({
        push_notifications: false, // Not implemented in backend
        low_stock_alerts_enabled: user.low_stock_alerts_enabled ?? true,
      });
    }
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await updateProfile(profileData);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      console.error('Profile update error:', err);
      if (err.response?.data?.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setError(errorMessages.join(', '));
      } else {
        setError(err.response?.data?.message || 'Failed to update profile');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (passwordData.password !== passwordData.password_confirmation) {
      setError('New passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await updateProfile({
        current_password: passwordData.current_password,
        password: passwordData.password,
        password_confirmation: passwordData.password_confirmation,
      });
      setSuccess('Password changed successfully!');
      setPasswordData({
        current_password: '',
        password: '',
        password_confirmation: '',
      });
    } catch (err) {
      console.error('Password update error:', err);
      if (err.response?.data?.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setError(errorMessages.join(', '));
      } else {
        setError(err.response?.data?.message || 'Failed to change password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await updateProfile({
        ...emailData,
        low_stock_alerts_enabled: notifications.low_stock_alerts_enabled,
      });
      setSuccess('Email settings saved successfully!');
    } catch (err) {
      console.error('Email settings update error:', err);
      if (err.response?.data?.errors) {
        const errorMessages = Object.values(err.response.data.errors).flat();
        setError(errorMessages.join(', '));
      } else {
        setError(err.response?.data?.message || 'Failed to save email settings');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationChange = async (name, value) => {
    const newNotifications = { ...notifications, [name]: value };
    setNotifications(newNotifications);

    if (name === 'low_stock_alerts_enabled') {
      try {
        await updateProfile({ low_stock_alerts_enabled: value });
      } catch (err) {
        console.error('Notification update error:', err);

        setNotifications(notifications);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-white dark:text-gray-900 mb-2">
          Settings
        </h1>
        <p className="text-gray-400 dark:text-gray-600 text-lg">
          Manage your account and preferences
        </p>
      </div>

      
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
        <div className="flex items-center space-x-3 mb-6">
          <svg className="w-6 h-6 text-white dark:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <h2 className="text-xl font-semibold text-white dark:text-gray-900">Profile</h2>
        </div>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          {error && activeSection === 'profile' && (
            <div className="p-4 bg-red-500 dark:bg-red-600 text-white rounded-lg animate-shake">
              {error}
            </div>
          )}
          {success && activeSection === 'profile' && (
            <div className="p-4 bg-green-500 dark:bg-green-600 text-white rounded-lg">
              {success}
            </div>
          )}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              value={profileData.company}
              onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              onClick={() => setActiveSection('profile')}
              className="px-6 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && activeSection === 'profile' ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>

      
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
        <div className="flex items-center space-x-3 mb-6">
          <svg className="w-6 h-6 text-white dark:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <h2 className="text-xl font-semibold text-white dark:text-gray-900">Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white dark:text-gray-900">Push Notifications</p>
              <p className="text-sm text-gray-400 dark:text-gray-600">Receive alerts in browser</p>
            </div>
            <button
              type="button"
              onClick={() => handleNotificationChange('push_notifications', !notifications.push_notifications)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.push_notifications ? 'bg-green-500' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.push_notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white dark:text-gray-900">Low Stock Alerts</p>
              <p className="text-sm text-gray-400 dark:text-gray-600">Get notified when items run low</p>
            </div>
            <button
              type="button"
              onClick={() => handleNotificationChange('low_stock_alerts_enabled', !notifications.low_stock_alerts_enabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.low_stock_alerts_enabled ? 'bg-green-500' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.low_stock_alerts_enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
        <div className="flex items-center space-x-3 mb-6">
          <svg className="w-6 h-6 text-white dark:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h2 className="text-xl font-semibold text-white dark:text-gray-900">Change Password</h2>
        </div>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {error && activeSection === 'password' && (
            <div className="p-4 bg-red-500 dark:bg-red-600 text-white rounded-lg animate-shake">
              {error}
            </div>
          )}
          {success && activeSection === 'password' && (
            <div className="p-4 bg-green-500 dark:bg-green-600 text-white rounded-lg">
              {success}
            </div>
          )}
          <div>
            <label htmlFor="current_password" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Current Password
            </label>
            <input
              id="current_password"
              name="current_password"
              type="password"
              value={passwordData.current_password}
              onChange={(e) => setPasswordData({ ...passwordData, current_password: e.target.value })}
              required
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              New Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={passwordData.password}
              onChange={(e) => setPasswordData({ ...passwordData, password: e.target.value })}
              required
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div>
            <label htmlFor="password_confirmation" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Confirm New Password
            </label>
            <input
              id="password_confirmation"
              name="password_confirmation"
              type="password"
              value={passwordData.password_confirmation}
              onChange={(e) => setPasswordData({ ...passwordData, password_confirmation: e.target.value })}
              required
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              onClick={() => setActiveSection('password')}
              className="px-6 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && activeSection === 'password' ? 'Changing...' : 'Change Password'}
            </button>
          </div>
        </form>
      </div>

      
      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-4 mb-6">
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="flex items-center space-x-2 text-white dark:text-gray-900 hover:text-gray-300 dark:hover:text-gray-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">
            {showGuide ? 'Hide' : 'Show'} Gmail App Password Setup Guide
          </span>
        </button>
      </div>

      {showGuide && (
        <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
          <h3 className="text-xl font-semibold text-white dark:text-gray-900 mb-4">
            How to Get a Gmail App Password
          </h3>
          <div className="space-y-4 text-gray-300 dark:text-gray-700 text-sm">
            <div>
              <h4 className="font-semibold text-white dark:text-gray-900 mb-2">Step 1: Enable 2-Step Verification</h4>
              <p>Go to your Google Account settings and enable 2-Step Verification if you haven't already.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white dark:text-gray-900 mb-2">Step 2: Generate App Password</h4>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Go to <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noopener noreferrer" className="text-blue-400 dark:text-blue-600 hover:underline">Google App Passwords</a></li>
                <li>Select "Mail" as the app</li>
                <li>Select "Other (Custom name)" as the device</li>
                <li>Enter "Inventory System" as the name</li>
                <li>Click "Generate"</li>
                <li>Copy the 16-character password (format: xxxx xxxx xxxx xxxx)</li>
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-white dark:text-gray-900 mb-2">Step 3: Use the App Password</h4>
              <p>Paste the app password in the "Gmail App Password" field below. You can paste it with or without spaces - the system will automatically format it.</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-800 dark:bg-gray-100 rounded-lg border border-gray-700 dark:border-gray-300 p-6 animate-fade-in">
        <div className="flex items-center space-x-3 mb-6">
          <svg className="w-6 h-6 text-white dark:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <h2 className="text-xl font-semibold text-white dark:text-gray-900">Email Configuration</h2>
        </div>
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          {error && activeSection === 'email' && (
            <div className="p-4 bg-red-500 dark:bg-red-600 text-white rounded-lg animate-shake">
              {error}
            </div>
          )}
          {success && activeSection === 'email' && (
            <div className="p-4 bg-green-500 dark:bg-green-600 text-white rounded-lg">
              {success}
            </div>
          )}
          <div>
            <label htmlFor="alert_email" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Alert Email Address *
            </label>
            <input
              id="alert_email"
              name="alert_email"
              type="email"
              value={emailData.alert_email}
              onChange={(e) => setEmailData({ ...emailData, alert_email: e.target.value })}
              required
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              placeholder="your-email@gmail.com"
            />
            <p className="mt-1 text-sm text-gray-400 dark:text-gray-600">
              This is where low stock alerts will be sent
            </p>
          </div>
          <div>
            <label htmlFor="sender_email" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Sender Email (Gmail) *
            </label>
            <input
              id="sender_email"
              name="sender_email"
              type="email"
              value={emailData.sender_email}
              onChange={(e) => setEmailData({ ...emailData, sender_email: e.target.value })}
              required
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              placeholder="your-email@gmail.com"
            />
            <p className="mt-1 text-sm text-gray-400 dark:text-gray-600">
              The Gmail address that will send the alerts
            </p>
          </div>
          <div>
            <label htmlFor="mail_password" className="block text-sm font-medium text-white dark:text-gray-900 mb-2">
              Gmail App Password *
            </label>
            <input
              id="mail_password"
              name="mail_password"
              type="password"
              value={emailData.mail_password}
              onChange={(e) => setEmailData({ ...emailData, mail_password: e.target.value })}
              required={!user?.mail_password}
              className="w-full px-4 py-2 bg-gray-700 dark:bg-gray-200 border border-gray-600 dark:border-gray-300 rounded-lg text-white dark:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              placeholder="xxxx xxxx xxxx xxxx"
            />
            <p className="mt-1 text-sm text-gray-400 dark:text-gray-600">
              {user?.mail_password 
                ? 'Enter a new password to update, or leave blank to keep current password'
                : 'Get this from Google App Passwords (see guide above)'}
            </p>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              onClick={() => setActiveSection('email')}
              className="px-6 py-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && activeSection === 'email' ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
