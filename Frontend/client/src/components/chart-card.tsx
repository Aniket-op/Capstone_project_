import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";

interface ChartCardProps {
  title: string;
  subtitle: string;
  type: 'line' | 'area' | 'bar';
  data: any[];
  dataKeys: string[];
  colors: string[];
  legendLabels?: string[];
  unit?: string;
}

export default function ChartCard({ 
  title, 
  subtitle, 
  type, 
  data, 
  dataKeys, 
  colors, 
  legendLabels,
  unit = ""
}: ChartCardProps) {
  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip formatter={(value: any) => [`${value}${unit}`, '']} />
            <Legend />
            {dataKeys.map((key, index) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={colors[index]}
                strokeWidth={2}
                dot={{ fill: colors[index], strokeWidth: 2, r: 4 }}
                name={legendLabels?.[index] || key}
              />
            ))}
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip formatter={(value: any) => [`${value}${unit}`, '']} />
            <Area
              type="monotone"
              dataKey={dataKeys[0]}
              stroke={colors[0]}
              fill={colors[0]}
              fillOpacity={0.2}
              name={legendLabels?.[0] || dataKeys[0]}
            />
          </AreaChart>
        );
      
      case 'bar':
        return (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip formatter={(value: any) => [`${value}${unit}`, '']} />
            <Bar 
              dataKey={dataKeys[0]} 
              fill={colors[0]}
              name={legendLabels?.[0] || dataKeys[0]}
            />
          </BarChart>
        );
      
      default:
        return null;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">{title}</CardTitle>
            <p className="text-sm text-gray-600">{subtitle}</p>
          </div>
          {legendLabels && (
            <div className="flex items-center space-x-4">
              {legendLabels.map((label, index) => (
                <div key={label} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: colors[index] }}
                  ></div>
                  <span className="text-xs text-gray-600">{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart() || <div />}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
