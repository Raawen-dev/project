import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer
} from 'recharts';
import { User, Truck, Package, TrendingUp, CheckCircle, ChevronDown } from 'lucide-react';

const AdminDashboard = () => {
  const [timeFilter, setTimeFilter] = useState('month');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalDrivers: 0,
    totalPackages: 0,
    deliveredPackages: 0,
    userCreationData: [],
    packageDeliveryData: [],
    packageStatusData: [],
    driverStatusData: [],  // <-- NEW state for driver availability
    packageNameDistributionData: []  // <-- NEW state for BarChart data
  });

  // Colors for charts
  const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: '2-digit',
      month: '2-digit'
    });
  };

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/stats';

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const usersResponse = await fetch(`${API_BASE_URL}/stats`);
      if (!usersResponse.ok) throw new Error('Error fetching users data');
      const usersData = await usersResponse.json();

      const packagesResponse = await fetch(`${API_BASE_URL}/packages/stats?period=${timeFilter}`);
      if (!packagesResponse.ok) throw new Error('Error fetching packages data');
      const packagesData = await packagesResponse.json();

      const userCreationResponse = await fetch(`${API_BASE_URL}/users/creation-stats?period=${timeFilter}`);
      if (!userCreationResponse.ok) throw new Error('Error fetching user creation data');
      const userCreationData = await userCreationResponse.json();

      const deliveryResponse = await fetch(`${API_BASE_URL}/packages/delivery-stats?period=${timeFilter}`);
      if (!deliveryResponse.ok) throw new Error('Error fetching delivery data');
      const deliveryData = await deliveryResponse.json();

      const statusResponse = await fetch(`${API_BASE_URL}/packages/status-distribution`);
      if (!statusResponse.ok) throw new Error('Error fetching status data');
      const statusData = await statusResponse.json();

      // NEW: Fetch driver availability status data
      const driverStatusResponse = await fetch(`${API_BASE_URL}/drivers/status-distribution`);
      if (!driverStatusResponse.ok) throw new Error('Error fetching driver status data');
      const driverStatusData = await driverStatusResponse.json();

      // NEW: Fetch package name distribution data for BarChart
      const packageNameDistributionResponse = await fetch(`${API_BASE_URL}/packages/name-distribution`);
      if (!packageNameDistributionResponse.ok) throw new Error('Error fetching package name distribution data');
      const packageNameDistributionData = await packageNameDistributionResponse.json();

      setDashboardData({
        totalUsers: usersData.totalUsers || 0,
        totalDrivers: usersData.totalDrivers || 0,
        totalPackages: packagesData.totalPackages || 0,
        deliveredPackages: packagesData.deliveredPackages || 0,
        userCreationData: userCreationData || [],
        packageDeliveryData: deliveryData || [],
        packageStatusData: statusData || [],
        driverStatusData: driverStatusData || [],  // <-- NEW
        packageNameDistributionData: packageNameDistributionData || []  // <-- NEW
      });

    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(`Error loading dashboard data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [timeFilter]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div style={{
          width: '3rem',
          height: '3rem',
          border: '3px solid #e5e7eb',
          borderTop: '3px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        margin: '1rem',
        padding: '1rem',
        background: 'linear-gradient(135deg, #fee2e2, #fecaca)',
        border: '2px solid #f87171',
        borderRadius: '0.75rem',
        color: '#dc2626',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <strong>Error:</strong> {error}
        <button
          onClick={fetchDashboardData}
          style={{
            marginLeft: '1rem',
            padding: '0.5rem 1rem',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '1.5rem 2rem',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      overflow: 'auto'
    }}>
      <div style={{ width: '100%', maxWidth: 'none' }}>
        {/* Header */}
        <div style={{
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
            lineHeight: 1.2
          }}>
            Admin Dashboard - Business Intelligence
          </h1>
          <div style={{ position: 'relative' }}>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              style={{
                appearance: 'none',
                background: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '0.75rem',
                padding: '0.75rem 2.5rem 0.75rem 1rem',
                fontSize: '1rem',
                fontWeight: '500',
                color: '#374151',
                cursor: 'pointer',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                minWidth: '180px'
              }}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <div style={{
              position: 'absolute',
              right: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              color: '#6b7280'
            }}>
              <ChevronDown size={18} />
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '140px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
                {dashboardData.totalUsers}
              </h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: 0 }}>Total Users</p>
            </div>
            <User size={48} style={{ opacity: 0.8 }} />
          </div>

          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '140px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
                {dashboardData.totalDrivers}
              </h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: 0 }}>Total Drivers</p>
            </div>
            <Truck size={48} style={{ opacity: 0.8 }} />
          </div>

          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            color: 'white',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '140px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
                {dashboardData.totalPackages}
              </h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: 0 }}>Total Packages</p>
            </div>
            <Package size={48} style={{ opacity: 0.8 }} />
          </div>

          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            color: 'white',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '140px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>
                {dashboardData.deliveredPackages}
              </h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, margin: 0 }}>Delivered Packages</p>
            </div>
            <CheckCircle size={48} style={{ opacity: 0.8 }} />
          </div>
        </div>

        {/* Charts */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          {/* User creation chart */}
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '400px'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#1f2937',
              paddingLeft: '1rem',
              borderLeft: '4px solid #667eea'
            }}>
              Number of Users Created by Period
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.userCreationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="period"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: '#334155'
                  }}
                />
                <Legend />
                <Bar dataKey="users" fill="#6366f1" name="Users" radius={[6, 6, 0, 0]} />
                <Bar dataKey="drivers" fill="#10b981" name="Drivers" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Package delivery stats chart */}
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '400px'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#1f2937',
              paddingLeft: '1rem',
              borderLeft: '4px solid #f093fb'
            }}>
              Package Delivery Over Time
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData.packageDeliveryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: '#334155'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#a78bfa" strokeWidth={3} dot={{ r: 4 }} name="Total Packages" />
                <Line type="monotone" dataKey="delivered" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} name="Delivered Packages" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Package status distribution (Pie) */}
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '400px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#1f2937',
              paddingLeft: '1rem',
              borderLeft: '4px solid #f97316'
            }}>
              Package Status Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dashboardData.packageStatusData}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={60}
                  fill="#8884d8"
                  paddingAngle={3}
                  label={({ status, percent }) => `${status}: ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {dashboardData.packageStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}`, `${name}`]}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: '#334155'
                  }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* === NEW === Driver availability status distribution (Pie) */}
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '400px',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#1f2937',
              paddingLeft: '1rem',
              borderLeft: '4px solid #3b82f6' // Blue color
            }}>
              Driver Availability Status Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dashboardData.driverStatusData}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={60}
                  fill="#8884d8"
                  paddingAngle={3}
                  label={({ status, percent }) => `${status}: ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {dashboardData.driverStatusData.map((entry, index) => (
                    <Cell
                      key={`cell-driver-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}`, `${name}`]}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: '#334155'
                  }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* === NEW === BarChart : Package Name Distribution */}
          <div style={{
            padding: '2rem',
            borderRadius: '1.25rem',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            minHeight: '400px',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#1f2937',
              paddingLeft: '1rem',
              borderLeft: '4px solid #2563eb' // Bleu plus foncé
            }}>
              Package Name Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={dashboardData.packageNameDistributionData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  interval={0}
                  angle={-30}
                  textAnchor="end"
                  height={60}
                />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: '#334155'
                  }}
                />
                <Legend />
                <Bar dataKey="count" fill="#2563eb" name="Number of Packages" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </div>
  );
  
};

export default AdminDashboard;
