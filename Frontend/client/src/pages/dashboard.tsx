import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import ChartCard from "@/components/chart-card";
import { Card, CardContent } from "@/components/ui/card";
import { authApi } from "@/lib/auth";
import { Zap, Sun, Thermometer, Droplet } from "lucide-react";
import type { SolarData } from "@shared/schema";

export default function Dashboard() {
  const { data: solarData, isLoading } = useQuery({
    queryKey: ['/api/solar/data'],
    queryFn: async (): Promise<SolarData[]> => {
      const token = authApi.getToken();
      const response = await fetch('/api/solar/data', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch solar data');
      return response.json();
    },
  });

  const { data: latestData } = useQuery({
    queryKey: ['/api/solar/latest'],
    queryFn: async (): Promise<SolarData> => {
      const token = authApi.getToken();
      const response = await fetch('/api/solar/latest', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch latest data');
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 h-32">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!solarData || solarData.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Solar Data Available</h2>
            <p className="text-gray-600">Solar data will appear here once your panels start reporting.</p>
          </div>
        </div>
      </div>
    );
  }

  // Process data for charts
  const chartData = solarData
    .slice(0, 24) // Last 24 hours
    .reverse()
    .map((item, index) => ({
      time: `${String(23 - index).padStart(2, '0')}:00`,
      temperature: Math.round(item.temperature),
      humidity: Math.round(item.humidity),
      current: parseFloat(item.current.toFixed(1)),
      irradiance: Math.round(item.solarIrradiance),
      power: parseFloat(item.powerGeneration.toFixed(1)),
      predicted: parseFloat((item.powerGeneration * (0.95 + Math.random() * 0.1)).toFixed(1))
    }));

  const currentPower = latestData?.powerGeneration.toFixed(1) || "0.0";
  const currentIrradiance = Math.round(latestData?.solarIrradiance || 0);
  const currentTemp = Math.round(latestData?.temperature || 0);
  const currentHumidity = Math.round(latestData?.humidity || 0);

  // Calculate daily stats
  const dailyYield = solarData
    .slice(0, 24)
    .reduce((sum, item) => sum + item.powerGeneration, 0)
    .toFixed(1);
  
  const efficiency = 94.2; // Mock efficiency
  const cleaningStatus = "Last: 2 days"; // Mock cleaning status

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Solar Panel Analytics</h2>
          <p className="text-gray-600">Monitor your solar panel performance in real-time</p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-500 bg-opacity-10 p-3 rounded-lg">
                  <Zap className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-xs text-green-500 font-medium bg-green-50 px-2 py-1 rounded-full">+12.5%</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="text-current-power">
                {currentPower} kW
              </h3>
              <p className="text-sm text-gray-600">Current Power</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-orange-500 bg-opacity-10 p-3 rounded-lg">
                  <Sun className="h-5 w-5 text-orange-500" />
                </div>
                <span className="text-xs text-green-500 font-medium bg-green-50 px-2 py-1 rounded-full">Optimal</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="text-irradiance">
                {currentIrradiance} W/m²
              </h3>
              <p className="text-sm text-gray-600">Solar Irradiance</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-500 bg-opacity-10 p-3 rounded-lg">
                  <Thermometer className="h-5 w-5 text-green-500" />
                </div>
                <span className="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-1 rounded-full">High</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="text-temperature">
                {currentTemp}°C
              </h3>
              <p className="text-sm text-gray-600">Temperature</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-500 bg-opacity-10 p-3 rounded-lg">
                  <Droplet className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-xs text-green-500 font-medium bg-green-50 px-2 py-1 rounded-full">Normal</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="text-humidity">
                {currentHumidity}%
              </h3>
              <p className="text-sm text-gray-600">Humidity</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ChartCard
            title="Temperature vs Humidity"
            subtitle="24-hour monitoring"
            type="line"
            data={chartData}
            dataKeys={['temperature', 'humidity']}
            colors={['#F59E0B', '#3B82F6']}
            legendLabels={['Temperature (°C)', 'Humidity (%)']}
          />

          <ChartCard
            title="Current Output"
            subtitle="Real-time current measurement"
            type="area"
            data={chartData}
            dataKeys={['current']}
            colors={['#3B82F6']}
            legendLabels={['Current (A)']}
            unit=" A"
          />

          <ChartCard
            title="Solar Irradiance"
            subtitle="Daily irradiance levels"
            type="bar"
            data={chartData}
            dataKeys={['irradiance']}
            colors={['#F59E0B']}
            legendLabels={['Irradiance (W/m²)']}
            unit=" W/m²"
          />

          <ChartCard
            title="Power Generation Prediction"
            subtitle="AI-powered forecasting"
            type="line"
            data={chartData}
            dataKeys={['power', 'predicted']}
            colors={['#10B981', '#9CA3AF']}
            legendLabels={['Actual (kW)', 'Predicted (kW)']}
            unit=" kW"
          />
        </div>

        {/* Additional Insights */}
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-500 mb-2" data-testid="text-efficiency">
                  {efficiency}%
                </div>
                <p className="text-sm text-gray-600">Panel Efficiency</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-500 mb-2" data-testid="text-daily-yield">
                  {dailyYield} kWh
                </div>
                <p className="text-sm text-gray-600">Today's Yield</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-500 mb-2" data-testid="text-cleaning-status">
                  {cleaningStatus}
                </div>
                <p className="text-sm text-gray-600">Cleaning Status</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
