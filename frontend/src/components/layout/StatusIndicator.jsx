import React, { useState, useEffect } from 'react';
import { Database, Activity } from 'lucide-react';
import { healthAPI } from '../../services/api';

const StatusIndicator = () => {
  const [status, setStatus] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await healthAPI.check();
        setStatus(response.data);
      } catch (error) {
        setStatus({
          status: 'error',
          database: { connected: false }
        });
      }
    };

    // Check on mount
    checkHealth();

    // Check every 30 seconds
    const interval = setInterval(checkHealth, 30000);

    return () => clearInterval(interval);
  }, []);

  if (!status) return null;

  const isHealthy = status.status === 'healthy' && status.database?.connected;

  return (
    <div className="relative">
      <button
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
      >
        <div className="relative">
          <Activity className={`h-4 w-4 ${isHealthy ? 'text-green-600' : 'text-red-600'}`} />
          <div className={`absolute -top-1 -right-1 h-2 w-2 rounded-full ${isHealthy ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
        </div>
        <Database className={`h-4 w-4 ${status.database?.connected ? 'text-green-600' : 'text-red-600'}`} />
      </button>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 animate-in slide-in-from-top-2">
          <h4 className="font-semibold text-sm mb-2">System Status</h4>
          
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Backend:</span>
              <span className={`font-medium ${isHealthy ? 'text-green-600' : 'text-red-600'}`}>
                {status.status === 'healthy' || status.status === 'degraded' ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Database:</span>
              <span className={`font-medium ${status.database?.connected ? 'text-green-600' : 'text-red-600'}`}>
                {status.database?.connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            {status.database?.message && (
              <div className="mt-2 pt-2 border-t border-gray-200">
                <p className="text-gray-600">{status.database.message}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusIndicator;

