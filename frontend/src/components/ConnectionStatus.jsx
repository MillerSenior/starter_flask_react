import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Database, Server, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { healthAPI } from '../services/api';

const ConnectionStatus = ({ showOnLoad = true, persistTime = 5000 }) => {
  const [status, setStatus] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        setIsLoading(true);
        const response = await healthAPI.check();
        setStatus(response.data);
        
        if (showOnLoad) {
          setIsVisible(true);
          // Auto-hide after specified time
          setTimeout(() => {
            setIsVisible(false);
          }, persistTime);
        }
      } catch (error) {
        setStatus({
          status: 'error',
          message: 'Failed to connect to backend',
          database: {
            connected: false,
            message: 'Unable to reach server'
          }
        });
        
        if (showOnLoad) {
          setIsVisible(true);
        }
      } finally {
        setIsLoading(false);
      }
    };

    checkHealth();
  }, [showOnLoad, persistTime]);

  if (isLoading || !status || !isVisible) {
    return null;
  }

  const getStatusColor = () => {
    if (status.status === 'healthy' && status.database?.connected) {
      return {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-700',
        icon: 'text-green-600',
        badge: 'bg-green-100 text-green-700 border-green-300'
      };
    } else if (status.status === 'degraded') {
      return {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        text: 'text-yellow-700',
        icon: 'text-yellow-600',
        badge: 'bg-yellow-100 text-yellow-700 border-yellow-300'
      };
    } else {
      return {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-700',
        icon: 'text-red-600',
        badge: 'bg-red-100 text-red-700 border-red-300'
      };
    }
  };

  const colors = getStatusColor();

  const getStatusIcon = () => {
    if (status.status === 'healthy' && status.database?.connected) {
      return <CheckCircle className={`h-5 w-5 ${colors.icon}`} />;
    } else if (status.status === 'degraded') {
      return <AlertCircle className={`h-5 w-5 ${colors.icon}`} />;
    } else {
      return <XCircle className={`h-5 w-5 ${colors.icon}`} />;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md animate-in slide-in-from-top-5">
      <Card className={`${colors.bg} ${colors.border} border-2 shadow-lg`}>
        <CardContent className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              {getStatusIcon()}
              <div>
                <h3 className={`font-semibold ${colors.text}`}>
                  System Status
                </h3>
                <p className={`text-sm ${colors.text} opacity-80`}>
                  {status.message}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className={`${colors.text} hover:opacity-70 transition-opacity`}
            >
              <XCircle className="h-4 w-4" />
            </button>
          </div>

          {/* Status Indicators */}
          <div className="mt-4 space-y-2">
            {/* Backend Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Server className={`h-4 w-4 ${colors.icon}`} />
                <span className={`text-sm font-medium ${colors.text}`}>Backend</span>
              </div>
              <Badge variant="outline" className={colors.badge}>
                {status.status === 'healthy' || status.status === 'degraded' ? 'Connected' : 'Disconnected'}
              </Badge>
            </div>

            {/* Database Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Database className={`h-4 w-4 ${colors.icon}`} />
                <span className={`text-sm font-medium ${colors.text}`}>Database</span>
              </div>
              <Badge variant="outline" className={colors.badge}>
                {status.database?.connected ? 'Connected' : 'Disconnected'}
              </Badge>
            </div>

            {/* Expand/Collapse Details */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-full text-xs ${colors.text} hover:underline text-left mt-2`}
            >
              {isExpanded ? '▼ Hide Details' : '▶ Show Details'}
            </button>

            {/* Expanded Details */}
            {isExpanded && (
              <div className={`mt-3 pt-3 border-t ${colors.border} space-y-2`}>
                <div className="text-xs">
                  <p className={`font-medium ${colors.text}`}>Database Message:</p>
                  <p className={`${colors.text} opacity-80 mt-1`}>
                    {status.database?.message || 'No information available'}
                  </p>
                </div>
                
                {status.database?.db_time && (
                  <div className="text-xs">
                    <p className={`font-medium ${colors.text}`}>Database Time:</p>
                    <p className={`${colors.text} opacity-80 mt-1`}>
                      {new Date(status.database.db_time).toLocaleString()}
                    </p>
                  </div>
                )}

                {status.timestamp && (
                  <div className="text-xs flex items-center space-x-2 mt-2">
                    <Clock className={`h-3 w-3 ${colors.icon}`} />
                    <span className={`${colors.text} opacity-80`}>
                      Checked: {new Date(status.timestamp).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConnectionStatus;

