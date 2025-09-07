import { useState, useEffect, useMemo } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { ArrowLeft, Activity, Brain, Zap, Settings, TrendingUp, Database, Wifi, Server, Cpu, MemoryStick, HardDrive, Eye, Target, BarChart3, PieChart, LineChart, MousePointer, Clock, AlertTriangle, CheckCircle, XCircle, Play, Pause, StopCircle, RefreshCw, Shield, Globe, Users, Layers, Code, Gauge, Sparkles, Workflow, Boxes, Network, ChevronUp, ChevronDown, MoreHorizontal, Filter, Calendar, Search, Download, Upload, TrendingDown, Zap as Lightning, Flame, Snowflake, ThermometerSun, Plus } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, RadialBarChart, RadialBar, ComposedChart, ScatterChart, Scatter } from 'recharts';

interface FuturisticDashboardProps {
  onBack: () => void;
}

// Generate realistic time-series data
const generateTimeSeriesData = (hours: number, baseValue: number, variance: number) => {
  const data = [];
  let currentValue = baseValue;
  
  for (let i = 0; i < hours; i++) {
    const timestamp = new Date(Date.now() - (hours - i) * 60 * 60 * 1000);
    currentValue += (Math.random() - 0.5) * variance;
    currentValue = Math.max(0, Math.min(100, currentValue));
    
    data.push({
      time: timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      value: Math.round(currentValue * 100) / 100,
      timestamp: timestamp.getTime()
    });
  }
  return data;
};

// Real-time AI metrics data
const aiModels = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    status: 'Active',
    accuracy: 94.8,
    latency: 127,
    requests: 15234,
    tokens: 2.4,
    cost: 142.50,
    uptime: 99.94,
    version: '4.0.1',
    type: 'Language Model',
    temperature: 0.7,
    maxTokens: 4096
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    status: 'Active',
    accuracy: 96.2,
    latency: 89,
    requests: 8742,
    tokens: 1.8,
    cost: 98.30,
    uptime: 99.87,
    version: '3.5.2',
    type: 'Language Model',
    temperature: 0.5,
    maxTokens: 8192
  },
  {
    id: 'dall-e-3',
    name: 'DALL·E 3',
    status: 'Training',
    accuracy: 89.1,
    latency: 2340,
    requests: 1247,
    tokens: 0,
    cost: 67.80,
    uptime: 97.23,
    version: '3.1.0',
    type: 'Image Model',
    temperature: 1.0,
    maxTokens: 0
  },
  {
    id: 'whisper-v3',
    name: 'Whisper v3',
    status: 'Active',
    accuracy: 97.3,
    latency: 456,
    requests: 3891,
    tokens: 0.7,
    cost: 34.20,
    uptime: 99.76,
    version: '3.2.1',
    type: 'Audio Model',
    temperature: 0.0,
    maxTokens: 0
  },
  {
    id: 'vision-pro',
    name: 'Vision Pro',
    status: 'Standby',
    accuracy: 91.7,
    latency: 234,
    requests: 892,
    tokens: 0,
    cost: 23.40,
    uptime: 98.45,
    version: '2.3.0',
    type: 'Vision Model',
    temperature: 0.3,
    maxTokens: 0
  },
  {
    id: 'embedding-ada',
    name: 'Embedding Ada',
    status: 'Active',
    accuracy: 0,
    latency: 34,
    requests: 45789,
    tokens: 12.3,
    cost: 189.60,
    uptime: 99.99,
    version: '2.0.8',
    type: 'Embedding Model',
    temperature: 0.0,
    maxTokens: 1536
  }
];

const systemMetrics = {
  cpu: { usage: 67.3, cores: 32, frequency: 3.8, temperature: 58 },
  memory: { usage: 78.9, total: 128, used: 101.2, available: 26.8 },
  gpu: { usage: 89.4, memory: 94.2, temperature: 72, power: 285 },
  storage: { usage: 45.7, read: 1.2, write: 0.8, iops: 15234 },
  network: { upload: 145.7, download: 234.6, latency: 12, packets: 98247 }
};

const performanceData = [
  { name: 'Request Rate', value: 85, target: 90, unit: '/min', color: '#3b82f6' },
  { name: 'Success Rate', value: 99.2, target: 99.5, unit: '%', color: '#10b981' },
  { name: 'Avg Response', value: 234, target: 200, unit: 'ms', color: '#f59e0b' },
  { name: 'Error Rate', value: 0.8, target: 1.0, unit: '%', color: '#ef4444' },
  { name: 'Throughput', value: 1247, target: 1500, unit: 'ops/s', color: '#8b5cf6' },
  { name: 'Cache Hit', value: 94.7, target: 95.0, unit: '%', color: '#06b6d4' }
];

const alertsData = [
  { id: 1, type: 'warning', message: 'GPU temperature approaching threshold', severity: 'medium', time: '2 min ago', model: 'DALL·E 3' },
  { id: 2, type: 'info', message: 'New model deployment completed', severity: 'low', time: '15 min ago', model: 'GPT-4 Turbo' },
  { id: 3, type: 'error', message: 'Rate limit exceeded for endpoint /api/v1/chat', severity: 'high', time: '1 hour ago', model: 'Claude 3 Opus' },
  { id: 4, type: 'success', message: 'Backup completed successfully', severity: 'low', time: '2 hours ago', model: 'System' },
  { id: 5, type: 'warning', message: 'Memory usage above 80%', severity: 'medium', time: '3 hours ago', model: 'Vision Pro' }
];

const usageByRegion = [
  { name: 'North America', value: 45.2, requests: 18934, color: '#3b82f6' },
  { name: 'Europe', value: 28.7, requests: 11247, color: '#10b981' },
  { name: 'Asia Pacific', value: 19.3, requests: 7892, color: '#f59e0b' },
  { name: 'South America', value: 4.1, requests: 1634, color: '#ef4444' },
  { name: 'Other', value: 2.7, requests: 987, color: '#8b5cf6' }
];

export function FuturisticDashboard({ onBack }: FuturisticDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedModel, setSelectedModel] = useState(aiModels[0]);
  const [realTimeData, setRealTimeData] = useState(() => generateTimeSeriesData(24, 75, 10));
  const [currentTime, setCurrentTime] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [systemStatus, setSystemStatus] = useState('optimal');
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [showSystemControlModal, setShowSystemControlModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<string>('');
  const [modelStates, setModelStates] = useState(() => 
    aiModels.reduce((acc, model) => ({ ...acc, [model.id]: model.status }), {} as Record<string, string>)
  );
  const [isPerformingAction, setIsPerformingAction] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      
      // Update real-time metrics
      setRealTimeData(prevData => {
        const newData = [...prevData];
        const lastValue = newData[newData.length - 1]?.value || 75;
        const newValue = Math.max(0, Math.min(100, lastValue + (Math.random() - 0.5) * 8));
        
        newData.push({
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          value: Math.round(newValue * 100) / 100,
          timestamp: Date.now()
        });
        
        return newData.slice(-24); // Keep last 24 hours
      });
      
      // Update system status based on various factors
      const criticalAlerts = alertsData.filter(a => a.severity === 'high').length;
      if (criticalAlerts > 0) {
        setSystemStatus('critical');
      } else if (systemMetrics.gpu.temperature > 70 || systemMetrics.memory.usage > 85) {
        setSystemStatus('warning');
      } else {
        setSystemStatus('optimal');
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'text-green-400 bg-green-400/20 border-green-400/50';
      case 'training': return 'text-yellow-400 bg-yellow-400/20 border-yellow-400/50';
      case 'standby': return 'text-blue-400 bg-blue-400/20 border-blue-400/50';
      default: return 'text-gray-400 bg-gray-400/20 border-gray-400/50';
    }
  };

  const getSystemStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const totalRequests = useMemo(() => {
    return aiModels.reduce((sum, model) => sum + model.requests, 0);
  }, []);

  const totalCost = useMemo(() => {
    return aiModels.reduce((sum, model) => sum + model.cost, 0);
  }, []);

  const averageLatency = useMemo(() => {
    const activeModels = aiModels.filter(m => m.status === 'Active');
    return activeModels.reduce((sum, model) => sum + model.latency, 0) / activeModels.length;
  }, []);

  // Button functionality handlers
  const handleModelAction = async (modelId: string, action: 'start' | 'stop' | 'restart') => {
    setIsPerformingAction(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const model = aiModels.find(m => m.id === modelId);
      const modelName = model?.name || 'Model';
      
      switch (action) {
        case 'start':
          setModelStates(prev => ({ ...prev, [modelId]: 'Active' }));
          toast.success('Model Started', {
            description: `${modelName} is now running and processing requests.`,
            duration: 3000,
          });
          break;
        case 'stop':
          setModelStates(prev => ({ ...prev, [modelId]: 'Standby' }));
          toast.success('Model Stopped', {
            description: `${modelName} has been safely stopped.`,
            duration: 3000,
          });
          break;
        case 'restart':
          setModelStates(prev => ({ ...prev, [modelId]: 'Training' }));
          toast.success('Model Restarting', {
            description: `${modelName} is restarting. This may take a few minutes.`,
            duration: 4000,
          });
          // Simulate restart completion
          setTimeout(() => {
            setModelStates(prev => ({ ...prev, [modelId]: 'Active' }));
            toast.success('Restart Complete', {
              description: `${modelName} is now active and ready.`,
            });
          }, 3000);
          break;
      }
    } catch (error) {
      toast.error('Action Failed', {
        description: 'Failed to perform the requested action. Please try again.',
      });
    } finally {
      setIsPerformingAction(false);
    }
  };

  const handleDeployNewModel = () => {
    setShowDeployModal(true);
  };

  const confirmDeployModel = async () => {
    setShowDeployModal(false);
    setIsPerformingAction(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Model Deployment Started', {
        description: 'New AI model is being deployed. This process may take several minutes.',
        duration: 5000,
      });
      
      // Simulate deployment progress
      setTimeout(() => {
        toast.success('Deployment Complete', {
          description: 'New model has been successfully deployed and is ready for use.',
        });
      }, 8000);
    } catch (error) {
      toast.error('Deployment Failed', {
        description: 'Failed to deploy new model. Please check system resources.',
      });
    } finally {
      setIsPerformingAction(false);
    }
  };

  const handleSystemControl = (action: string) => {
    setPendingAction(action);
    setShowSystemControlModal(true);
  };

  const confirmSystemAction = async () => {
    setShowSystemControlModal(false);
    setIsPerformingAction(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      switch (pendingAction) {
        case 'start-all':
          setModelStates(prev => 
            Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: 'Active' }), {})
          );
          toast.success('All Systems Started', {
            description: 'All AI models and services are now active.',
            duration: 4000,
          });
          break;
        case 'pause-training':
          toast.success('Training Paused', {
            description: 'All training processes have been paused. Models remain active.',
            duration: 3000,
          });
          break;
        case 'restart-services':
          toast.success('Services Restarting', {
            description: 'All services are being restarted. This may take a few minutes.',
            duration: 5000,
          });
          setTimeout(() => {
            toast.success('Restart Complete', {
              description: 'All services have been successfully restarted.',
            });
          }, 4000);
          break;
        case 'emergency-stop':
          setModelStates(prev => 
            Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: 'Standby' }), {})
          );
          setSystemStatus('critical');
          toast.error('Emergency Stop Activated', {
            description: 'All systems have been safely stopped. Manual restart required.',
            duration: 6000,
          });
          break;
      }
    } catch (error) {
      toast.error('System Action Failed', {
        description: 'Failed to perform system action. Please try again.',
      });
    } finally {
      setIsPerformingAction(false);
      setPendingAction('');
    }
  };

  const handleRefreshData = async () => {
    setIsPerformingAction(true);
    toast.info('Refreshing Data', {
      description: 'Updating all dashboard metrics...',
      duration: 2000,
    });
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setRealTimeData(generateTimeSeriesData(24, 75, 10));
      toast.success('Data Refreshed', {
        description: 'All dashboard metrics have been updated.',
      });
    } catch (error) {
      toast.error('Refresh Failed', {
        description: 'Failed to refresh data. Please try again.',
      });
    } finally {
      setIsPerformingAction(false);
    }
  };

  const toggleMonitoringMode = () => {
    setIsMonitoring(!isMonitoring);
    toast.info(isMonitoring ? 'Configuration Mode' : 'Monitoring Mode', {
      description: isMonitoring ? 
        'Switched to configuration mode. You can now modify system settings.' :
        'Switched to monitoring mode. Real-time data updates are active.',
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Advanced Header */}
      <div className="bg-slate-800/90 border-b border-slate-700/50 backdrop-blur-xl sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-600 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Exit Dashboard
              </Button>
              <div className="h-6 w-px bg-slate-600" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">AI Control Center</h1>
                  <p className="text-sm text-slate-400">Neural Intelligence Platform</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              {/* System Status */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm text-slate-400">System Status</div>
                  <div className={`text-sm font-medium ${getSystemStatusColor(systemStatus)}`}>
                    {systemStatus.charAt(0).toUpperCase() + systemStatus.slice(1)}
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full animate-pulse ${
                  systemStatus === 'optimal' ? 'bg-green-400' :
                  systemStatus === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                }`} />
              </div>
              
              {/* Real-time Clock */}
              <div className="text-right">
                <div className="text-sm text-slate-400">Current Time</div>
                <div className="text-lg font-mono text-blue-400">
                  {currentTime.toLocaleTimeString('en-US', { hour12: false })}
                </div>
              </div>
              
              {/* Control Buttons */}
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={autoRefresh ? "default" : "outline"}
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  disabled={isPerformingAction}
                  className={autoRefresh ? 
                    "bg-blue-600 hover:bg-blue-700 text-white" : 
                    "border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                  }
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
                  Auto Refresh
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={toggleMonitoringMode}
                  disabled={isPerformingAction}
                  className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                >
                  {isMonitoring ? <Eye className="w-4 h-4 mr-2" /> : <Settings className="w-4 h-4 mr-2" />}
                  {isMonitoring ? 'Monitoring' : 'Configure'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Advanced Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 bg-slate-800 border border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="models" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Brain className="w-4 h-4 mr-2" />
              AI Models
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <PieChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="monitoring" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Activity className="w-4 h-4 mr-2" />
              Monitoring
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-300">Total Requests</h3>
                    <Target className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{formatNumber(totalRequests)}</div>
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                    <span className="text-green-400">+12.5% from last hour</span>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-300">Total Cost</h3>
                    <Database className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">${totalCost.toFixed(2)}</div>
                  <div className="flex items-center text-sm">
                    <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                    <span className="text-red-400">-2.3% from yesterday</span>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-300">Avg Latency</h3>
                    <Clock className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{Math.round(averageLatency)}ms</div>
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-yellow-400">+5.2% from last hour</span>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-300">Active Models</h3>
                    <Layers className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    {aiModels.filter(m => m.status === 'Active').length}
                  </div>
                  <div className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
                    <span className="text-green-400">All systems operational</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Real-time Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Request Volume Chart */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl text-white">Request Volume (24h)</h3>
                    <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/50">
                      Live
                    </Badge>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={realTimeData}>
                        <defs>
                          <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="time" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1e293b', 
                            border: '1px solid #475569',
                            borderRadius: '8px',
                            color: '#ffffff'
                          }} 
                        />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#3b82f6" 
                          fillOpacity={1} 
                          fill="url(#colorRequests)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>

              {/* System Resources */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-xl text-white mb-6">System Resources</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Cpu className="w-5 h-5 text-blue-400" />
                        <div>
                          <p className="text-white">CPU Usage</p>
                          <p className="text-sm text-slate-400">{systemMetrics.cpu.cores} cores @ {systemMetrics.cpu.frequency}GHz</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white">{systemMetrics.cpu.usage}%</p>
                        <div className="w-32">
                          <Progress value={systemMetrics.cpu.usage} className="bg-slate-700" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MemoryStick className="w-5 h-5 text-green-400" />
                        <div>
                          <p className="text-white">Memory Usage</p>
                          <p className="text-sm text-slate-400">{systemMetrics.memory.used}GB / {systemMetrics.memory.total}GB</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white">{systemMetrics.memory.usage}%</p>
                        <div className="w-32">
                          <Progress value={systemMetrics.memory.usage} className="bg-slate-700" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-yellow-400" />
                        <div>
                          <p className="text-white">GPU Usage</p>
                          <p className="text-sm text-slate-400">Memory: {systemMetrics.gpu.memory}% | {systemMetrics.gpu.power}W</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white">{systemMetrics.gpu.usage}%</p>
                        <div className="w-32">
                          <Progress value={systemMetrics.gpu.usage} className="bg-slate-700" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Network className="w-5 h-5 text-purple-400" />
                        <div>
                          <p className="text-white">Network</p>
                          <p className="text-sm text-slate-400">↑{systemMetrics.network.upload} ↓{systemMetrics.network.download} MB/s</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white">{systemMetrics.network.latency}ms</p>
                        <p className="text-sm text-slate-400">{formatNumber(systemMetrics.network.packets)} packets</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Alerts */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Recent Alerts</h3>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => toast.info('Filter Options', {
                      description: 'Advanced filtering options coming soon.',
                      duration: 2000,
                    })}
                    disabled={isPerformingAction}
                    className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
                <div className="space-y-4">
                  {alertsData.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="flex items-center gap-4 p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
                      <div className={`w-3 h-3 rounded-full ${
                        alert.type === 'error' ? 'bg-red-400' :
                        alert.type === 'warning' ? 'bg-yellow-400' :
                        alert.type === 'success' ? 'bg-green-400' : 'bg-blue-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-white">{alert.message}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-slate-400">
                          <span>{alert.time}</span>
                          <span>•</span>
                          <span>{alert.model}</span>
                          <Badge variant="outline" className={`text-xs ${
                            alert.severity === 'high' ? 'border-red-500 text-red-400' :
                            alert.severity === 'medium' ? 'border-yellow-500 text-yellow-400' :
                            'border-green-500 text-green-400'
                          }`}>
                            {alert.severity}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* AI Models Tab */}
          <TabsContent value="models" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Model List */}
              <div className="lg:col-span-2">
                <Card className="bg-slate-800 border-slate-700 shadow-xl">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl text-white">AI Models</h3>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={handleDeployNewModel}
                          disabled={isPerformingAction}
                          className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Deploy New
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={handleRefreshData}
                          disabled={isPerformingAction}
                          className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                        >
                          <RefreshCw className={`w-4 h-4 ${isPerformingAction ? 'animate-spin' : ''}`} />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {aiModels.map((model) => (
                        <div 
                          key={model.id}
                          className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                            selectedModel.id === model.id 
                              ? 'border-blue-500 bg-blue-500/10' 
                              : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                          }`}
                          onClick={() => setSelectedModel(model)}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="text-white font-medium">{model.name}</h4>
                              <p className="text-sm text-slate-400">{model.type} • v{model.version}</p>
                            </div>
                            <Badge className={getStatusColor(modelStates[model.id] || model.status)}>
                              {modelStates[model.id] || model.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-slate-400">Requests</p>
                              <p className="text-white font-medium">{formatNumber(model.requests)}</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Latency</p>
                              <p className="text-white font-medium">{model.latency}ms</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Cost</p>
                              <p className="text-white font-medium">${model.cost}</p>
                            </div>
                          </div>
                          
                          {model.accuracy > 0 && (
                            <div className="mt-3">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-xs text-slate-400">Accuracy</span>
                                <span className="text-xs text-white">{model.accuracy}%</span>
                              </div>
                              <Progress value={model.accuracy} className="bg-slate-600" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Model Details */}
              <div>
                <Card className="bg-slate-800 border-slate-700 shadow-xl">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg text-white">Model Details</h3>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => toast.info('Model Settings', {
                          description: 'Model configuration panel coming soon.',
                          duration: 2000,
                        })}
                        disabled={isPerformingAction}
                        className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-white font-medium mb-2">{selectedModel.name}</h4>
                        <p className="text-sm text-slate-400 mb-4">{selectedModel.type}</p>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Version</span>
                            <span className="text-white">{selectedModel.version}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Status</span>
                            <Badge className={getStatusColor(selectedModel.status)}>
                              {selectedModel.status}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Uptime</span>
                            <span className="text-white">{selectedModel.uptime}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Temperature</span>
                            <span className="text-white">{selectedModel.temperature}</span>
                          </div>
                          {selectedModel.maxTokens > 0 && (
                            <div className="flex justify-between">
                              <span className="text-slate-400">Max Tokens</span>
                              <span className="text-white">{selectedModel.maxTokens}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <Separator className="bg-slate-600" />
                      
                      <div>
                        <h5 className="text-white font-medium mb-3">Performance Metrics</h5>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm text-slate-400">Avg Latency</span>
                              <span className="text-sm text-white">{selectedModel.latency}ms</span>
                            </div>
                            <Progress value={(selectedModel.latency / 1000) * 100} className="bg-slate-600" />
                          </div>
                          
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm text-slate-400">Token Usage</span>
                              <span className="text-sm text-white">{selectedModel.tokens}M</span>
                            </div>
                            <Progress value={(selectedModel.tokens / 5) * 100} className="bg-slate-600" />
                          </div>
                          
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-sm text-slate-400">Cost Efficiency</span>
                              <span className="text-sm text-white">{(100 - (selectedModel.cost / 200) * 100).toFixed(1)}%</span>
                            </div>
                            <Progress value={100 - (selectedModel.cost / 200) * 100} className="bg-slate-600" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          onClick={() => handleModelAction(
                            selectedModel.id, 
                            modelStates[selectedModel.id] === 'Active' ? 'stop' : 'start'
                          )}
                          disabled={isPerformingAction}
                          className={`w-full ${
                            modelStates[selectedModel.id] === 'Active' 
                              ? 'bg-red-600 hover:bg-red-700 text-white' 
                              : 'bg-green-600 hover:bg-green-700 text-white'
                          }`}
                        >
                          {modelStates[selectedModel.id] === 'Active' ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Stop Model
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Start Model
                            </>
                          )}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleModelAction(selectedModel.id, 'restart')}
                          disabled={isPerformingAction}
                          className="w-full border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                        >
                          <RefreshCw className={`w-4 h-4 mr-2 ${isPerformingAction ? 'animate-spin' : ''}`} />
                          Restart Model
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Performance Metrics */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-xl text-white mb-6">Performance Metrics</h3>
                  <div className="space-y-6">
                    {performanceData.map((metric, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-300">{metric.name}</span>
                          <span className="text-white font-medium">
                            {metric.value}{metric.unit}
                          </span>
                        </div>
                        <div className="relative">
                          <Progress 
                            value={(metric.value / metric.target) * 100} 
                            className="bg-slate-700"
                          />
                          <div 
                            className="absolute top-0 h-full w-1 bg-yellow-400 rounded-full"
                            style={{ left: `${(metric.target / (metric.target * 1.2)) * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>Current: {metric.value}{metric.unit}</span>
                          <span>Target: {metric.target}{metric.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Performance Chart */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-xl text-white mb-6">Performance Trends</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart
                        data={performanceData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1e293b', 
                            border: '1px solid #475569',
                            borderRadius: '8px',
                            color: '#ffffff'
                          }} 
                        />
                        <Bar dataKey="value" fill="#3b82f6" />
                        <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeDasharray="3 3" strokeWidth={2} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>
            </div>

            {/* Resource Usage Over Time */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Resource Usage Over Time</h3>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toast.info('Exporting Performance Data', {
                        description: 'Performance report will be downloaded shortly.',
                        duration: 2000,
                      })}
                      disabled={isPerformingAction}
                      className="border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => toast.success('Performance Optimized', {
                        description: 'System performance has been automatically optimized.',
                        duration: 3000,
                      })}
                      disabled={isPerformingAction}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Gauge className="w-4 h-4 mr-2" />
                      Optimize
                    </Button>
                  </div>
                </div>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart data={realTimeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="time" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #475569',
                          borderRadius: '8px',
                          color: '#ffffff'
                        }} 
                      />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>

            {/* Performance Actions */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h3 className="text-xl text-white mb-6">Performance Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    onClick={() => toast.success('Performance Test Started', {
                      description: 'Running comprehensive performance benchmarks...',
                      duration: 4000,
                    })}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    <Target className="w-6 h-6" />
                    <span className="text-sm">Run Benchmark</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => toast.info('Performance Analysis', {
                      description: 'Generating detailed performance analysis report...',
                      duration: 3000,
                    })}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-blue-500/50 text-blue-300 hover:bg-blue-500/20 hover:text-blue-200"
                  >
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-sm">Analyze Metrics</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => toast.success('Cache Cleared', {
                      description: 'System cache has been cleared successfully.',
                      duration: 2000,
                    })}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-orange-500/50 text-orange-300 hover:bg-orange-500/20 hover:text-orange-200"
                  >
                    <RefreshCw className="w-6 h-6" />
                    <span className="text-sm">Clear Cache</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => toast.info('Scaling Configuration', {
                      description: 'Auto-scaling settings panel opening soon.',
                      duration: 2000,
                    })}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-green-500/50 text-green-300 hover:bg-green-500/20 hover:text-green-200"
                  >
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-sm">Auto Scale</span>
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Usage by Region */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-xl text-white mb-6">Usage by Region</h3>
                  <div className="space-y-6">
                    {/* Custom CSS-based Pie Chart */}
                    <div className="relative w-64 h-64 mx-auto">
                      <div className="absolute inset-0 rounded-full" style={{
                        background: `conic-gradient(
                          ${usageByRegion[0].color} 0deg ${usageByRegion[0].value * 3.6}deg,
                          ${usageByRegion[1].color} ${usageByRegion[0].value * 3.6}deg ${(usageByRegion[0].value + usageByRegion[1].value) * 3.6}deg,
                          ${usageByRegion[2].color} ${(usageByRegion[0].value + usageByRegion[1].value) * 3.6}deg ${(usageByRegion[0].value + usageByRegion[1].value + usageByRegion[2].value) * 3.6}deg,
                          ${usageByRegion[3].color} ${(usageByRegion[0].value + usageByRegion[1].value + usageByRegion[2].value) * 3.6}deg ${(usageByRegion[0].value + usageByRegion[1].value + usageByRegion[2].value + usageByRegion[3].value) * 3.6}deg,
                          ${usageByRegion[4].color} ${(usageByRegion[0].value + usageByRegion[1].value + usageByRegion[2].value + usageByRegion[3].value) * 3.6}deg 360deg
                        )`
                      }}>
                        <div className="absolute inset-8 bg-slate-800 rounded-full flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-white">{formatNumber(usageByRegion.reduce((sum, region) => sum + region.requests, 0))}</div>
                            <div className="text-sm text-slate-400">Total Requests</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Legend */}
                    <div className="space-y-3">
                      {usageByRegion.map((region, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-4 h-4 rounded-full" 
                              style={{ backgroundColor: region.color }}
                            />
                            <span className="text-slate-300">{region.name}</span>
                            <span className="text-slate-500">({region.value}%)</span>
                          </div>
                          <span className="text-white">{formatNumber(region.requests)} requests</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Model Performance Comparison */}
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-xl text-white mb-6">Model Performance Comparison</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={aiModels.filter(m => m.accuracy > 0)}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1e293b', 
                            border: '1px solid #475569',
                            borderRadius: '8px',
                            color: '#ffffff'
                          }} 
                        />
                        <Bar dataKey="accuracy" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>
            </div>

            {/* Cost Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-lg text-white mb-4">Cost Breakdown</h3>
                  <div className="space-y-4">
                    {aiModels.map((model, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-slate-300 text-sm">{model.name}</span>
                        <span className="text-white font-medium">${model.cost}</span>
                      </div>
                    ))}
                    <Separator className="bg-slate-600" />
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">Total</span>
                      <span className="text-white font-bold">${totalCost.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-lg text-white mb-4">Request Distribution</h3>
                  <div className="space-y-4">
                    {aiModels.map((model, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">{model.name}</span>
                          <span className="text-white">{formatNumber(model.requests)}</span>
                        </div>
                        <Progress 
                          value={(model.requests / totalRequests) * 100} 
                          className="bg-slate-700"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6">
                  <h3 className="text-lg text-white mb-4">Efficiency Metrics</h3>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400 mb-2">
                        {((totalRequests / totalCost) / 10).toFixed(1)}K
                      </div>
                      <p className="text-sm text-slate-400">Requests per Dollar</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-400 mb-2">
                        {Math.round(averageLatency)}ms
                      </div>
                      <p className="text-sm text-slate-400">Average Response Time</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-400 mb-2">
                        99.2%
                      </div>
                      <p className="text-sm text-slate-400">Overall Uptime</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-8">
            {/* System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    systemMetrics.cpu.temperature < 60 ? 'bg-green-500/20' :
                    systemMetrics.cpu.temperature < 80 ? 'bg-yellow-500/20' : 'bg-red-500/20'
                  }`}>
                    <ThermometerSun className={`w-8 h-8 ${
                      systemMetrics.cpu.temperature < 60 ? 'text-green-400' :
                      systemMetrics.cpu.temperature < 80 ? 'text-yellow-400' : 'text-red-400'
                    }`} />
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">{systemMetrics.cpu.temperature}°C</div>
                  <p className="text-slate-400">CPU Temperature</p>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Activity className="w-8 h-8 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">{systemMetrics.storage.iops}</div>
                  <p className="text-slate-400">IOPS</p>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Network className="w-8 h-8 text-purple-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">{systemMetrics.network.latency}ms</div>
                  <p className="text-slate-400">Network Latency</p>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 shadow-xl">
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-yellow-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Lightning className="w-8 h-8 text-yellow-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">{systemMetrics.gpu.power}W</div>
                  <p className="text-slate-400">GPU Power</p>
                </div>
              </Card>
            </div>

            {/* Live Monitoring */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Live System Monitoring</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm">Live</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-white mb-4">Resource Utilization</h4>
                    <div className="space-y-6">
                      {/* Custom Resource Circles */}
                      <div className="grid grid-cols-2 gap-6">
                        {/* CPU Usage */}
                        <div className="text-center">
                          <div className="relative w-20 h-20 mx-auto mb-3">
                            <div className="absolute inset-0 bg-slate-700 rounded-full"></div>
                            <div 
                              className="absolute inset-0 rounded-full" 
                              style={{
                                background: `conic-gradient(#3b82f6 0deg ${systemMetrics.cpu.usage * 3.6}deg, #374151 ${systemMetrics.cpu.usage * 3.6}deg 360deg)`
                              }}
                            >
                              <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{systemMetrics.cpu.usage}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-blue-400">CPU</div>
                        </div>

                        {/* Memory Usage */}
                        <div className="text-center">
                          <div className="relative w-20 h-20 mx-auto mb-3">
                            <div className="absolute inset-0 bg-slate-700 rounded-full"></div>
                            <div 
                              className="absolute inset-0 rounded-full" 
                              style={{
                                background: `conic-gradient(#10b981 0deg ${systemMetrics.memory.usage * 3.6}deg, #374151 ${systemMetrics.memory.usage * 3.6}deg 360deg)`
                              }}
                            >
                              <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{systemMetrics.memory.usage}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-green-400">Memory</div>
                        </div>

                        {/* GPU Usage */}
                        <div className="text-center">
                          <div className="relative w-20 h-20 mx-auto mb-3">
                            <div className="absolute inset-0 bg-slate-700 rounded-full"></div>
                            <div 
                              className="absolute inset-0 rounded-full" 
                              style={{
                                background: `conic-gradient(#f59e0b 0deg ${systemMetrics.gpu.usage * 3.6}deg, #374151 ${systemMetrics.gpu.usage * 3.6}deg 360deg)`
                              }}
                            >
                              <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{systemMetrics.gpu.usage}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-yellow-400">GPU</div>
                        </div>

                        {/* Storage Usage */}
                        <div className="text-center">
                          <div className="relative w-20 h-20 mx-auto mb-3">
                            <div className="absolute inset-0 bg-slate-700 rounded-full"></div>
                            <div 
                              className="absolute inset-0 rounded-full" 
                              style={{
                                background: `conic-gradient(#ef4444 0deg ${systemMetrics.storage.usage * 3.6}deg, #374151 ${systemMetrics.storage.usage * 3.6}deg 360deg)`
                              }}
                            >
                              <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold text-white">{systemMetrics.storage.usage}%</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm text-red-400">Storage</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white mb-4">Alert Summary</h4>
                    <div className="space-y-4">
                      {alertsData.slice(0, 4).map((alert) => (
                        <div key={alert.id} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg">
                          <div className={`w-2 h-2 rounded-full ${
                            alert.type === 'error' ? 'bg-red-400' :
                            alert.type === 'warning' ? 'bg-yellow-400' :
                            alert.type === 'success' ? 'bg-green-400' : 'bg-blue-400'
                          }`} />
                          <div className="flex-1">
                            <p className="text-white text-sm">{alert.message}</p>
                            <p className="text-slate-400 text-xs">{alert.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                        <div className="text-red-400 font-bold">
                          {alertsData.filter(a => a.severity === 'high').length}
                        </div>
                        <div className="text-slate-400 text-xs">Critical</div>
                      </div>
                      <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                        <div className="text-yellow-400 font-bold">
                          {alertsData.filter(a => a.severity === 'medium').length}
                        </div>
                        <div className="text-slate-400 text-xs">Warning</div>
                      </div>
                      <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                        <div className="text-green-400 font-bold">
                          {alertsData.filter(a => a.severity === 'low').length}
                        </div>
                        <div className="text-slate-400 text-xs">Info</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Control Actions */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h3 className="text-xl text-white mb-6">System Controls</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button 
                    onClick={() => handleSystemControl('start-all')}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Play className="w-6 h-6" />
                    <span className="text-sm">Start All</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleSystemControl('pause-training')}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/20 hover:text-yellow-200"
                  >
                    <Pause className="w-6 h-6" />
                    <span className="text-sm">Pause Training</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleSystemControl('restart-services')}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-green-500/50 text-green-300 hover:bg-green-500/20 hover:text-green-200"
                  >
                    <RefreshCw className={`w-6 h-6 ${isPerformingAction ? 'animate-spin' : ''}`} />
                    <span className="text-sm">Restart Services</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleSystemControl('emergency-stop')}
                    disabled={isPerformingAction}
                    className="h-20 flex flex-col gap-2 border-red-500/50 text-red-300 hover:bg-red-500/20 hover:text-red-200"
                  >
                    <StopCircle className="w-6 h-6" />
                    <span className="text-sm">Emergency Stop</span>
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Deploy New Model Modal */}
      <Dialog open={showDeployModal} onOpenChange={setShowDeployModal}>
        <DialogContent className="max-w-md" style={{
          background: `linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))`,
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5)`
        }}>
          <DialogHeader>
            <DialogTitle className="text-xl text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-blue-400" />
              Deploy New AI Model
            </DialogTitle>
            <DialogDescription className="text-slate-300">
              This will deploy a new AI model to the system. The process may take several minutes to complete.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">Model Configuration:</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Type: Language Model (GPT-4.5)</li>
                <li>• Memory: 16GB VRAM required</li>
                <li>• Deployment time: ~5-8 minutes</li>
                <li>• Auto-scaling: Enabled</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowDeployModal(false)}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                disabled={isPerformingAction}
              >
                Cancel
              </Button>
              <Button
                onClick={confirmDeployModel}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                disabled={isPerformingAction}
              >
                <Play className="w-4 h-4 mr-2" />
                Deploy Model
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* System Control Confirmation Modal */}
      <Dialog open={showSystemControlModal} onOpenChange={setShowSystemControlModal}>
        <DialogContent className="max-w-md" style={{
          background: `linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))`,
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5)`
        }}>
          <DialogHeader>
            <DialogTitle className="text-xl text-white flex items-center gap-2">
              {pendingAction === 'emergency-stop' && <StopCircle className="w-5 h-5 text-red-400" />}
              {pendingAction === 'start-all' && <Play className="w-5 h-5 text-green-400" />}
              {pendingAction === 'pause-training' && <Pause className="w-5 h-5 text-yellow-400" />}
              {pendingAction === 'restart-services' && <RefreshCw className="w-5 h-5 text-blue-400" />}
              Confirm System Action
            </DialogTitle>
            <DialogDescription className="text-slate-300">
              {pendingAction === 'emergency-stop' && 'This will immediately stop all AI models and services. Use only in emergency situations.'}
              {pendingAction === 'start-all' && 'This will start all AI models and services. System resources will be fully utilized.'}
              {pendingAction === 'pause-training' && 'This will pause all training processes while keeping inference models active.'}
              {pendingAction === 'restart-services' && 'This will restart all system services. There may be brief downtime.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className={`${
              pendingAction === 'emergency-stop' ? 'bg-red-500/10 border-red-500/20' :
              pendingAction === 'start-all' ? 'bg-green-500/10 border-green-500/20' :
              pendingAction === 'pause-training' ? 'bg-yellow-500/10 border-yellow-500/20' :
              'bg-blue-500/10 border-blue-500/20'
            } border rounded-lg p-4`}>
              <div className="text-white font-medium mb-2">
                {pendingAction === 'emergency-stop' && '⚠️ Warning: Emergency Stop'}
                {pendingAction === 'start-all' && '🚀 Starting All Systems'}
                {pendingAction === 'pause-training' && '⏸️ Pausing Training'}
                {pendingAction === 'restart-services' && '🔄 Restarting Services'}
              </div>
              <div className="text-sm text-slate-300">
                {pendingAction === 'emergency-stop' && 'All active requests will be terminated. Manual restart required.'}
                {pendingAction === 'start-all' && 'All models will be activated. Monitor system resources.'}
                {pendingAction === 'pause-training' && 'Training will pause but inference will continue.'}
                {pendingAction === 'restart-services' && 'Services will restart automatically. Brief downtime expected.'}
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowSystemControlModal(false)}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-900 bg-white hover:bg-slate-100 hover:text-slate-900"
                disabled={isPerformingAction}
              >
                Cancel
              </Button>
              <Button
                onClick={confirmSystemAction}
                className={`flex-1 text-white ${
                  pendingAction === 'emergency-stop' ? 'bg-red-600 hover:bg-red-700' :
                  pendingAction === 'start-all' ? 'bg-green-600 hover:bg-green-700' :
                  pendingAction === 'pause-training' ? 'bg-yellow-600 hover:bg-yellow-700' :
                  'bg-blue-600 hover:bg-blue-700'
                }`}
                disabled={isPerformingAction}
              >
                {pendingAction === 'emergency-stop' && <StopCircle className="w-4 h-4 mr-2" />}
                {pendingAction === 'start-all' && <Play className="w-4 h-4 mr-2" />}
                {pendingAction === 'pause-training' && <Pause className="w-4 h-4 mr-2" />}
                {pendingAction === 'restart-services' && <RefreshCw className="w-4 h-4 mr-2" />}
                Confirm
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}