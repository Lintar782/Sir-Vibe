import { useNavigate } from "react-router-dom";
import { 
  TrendingUp, 
  Users, 
  Package, 
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const kpiData = [
  { title: "Total Revenue", value: "$12,845.00", trend: "+12.5%", trendUp: true, icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-500/10" },
  { title: "Transactions", value: "456", trend: "+5.2%", trendUp: true, icon: ShoppingCart, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { title: "Active Customers", value: "1,204", trend: "-2.4%", trendUp: false, icon: Users, color: "text-amber-500", bg: "bg-amber-500/10" },
  { title: "Low Stock Items", value: "12", trend: "+2 new", trendUp: false, icon: Package, color: "text-rose-500", bg: "bg-rose-500/10" },
];

const chartData = [
  { name: "Mon", sales: 4000 },
  { name: "Tue", sales: 3000 },
  { name: "Wed", sales: 5000 },
  { name: "Thu", sales: 2780 },
  { name: "Fri", sales: 6890 },
  { name: "Sat", sales: 8390 },
  { name: "Sun", sales: 9490 },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="hover:shadow-lg transition-shadow border-border/50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <div className={`${kpi.bg} ${kpi.color} p-2 rounded-lg`}><kpi.icon size={18} /></div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center mt-1 text-xs">
                {kpi.trendUp ? <ArrowUpRight className="text-emerald-500 mr-1" size={14} /> : <ArrowDownRight className="text-rose-500 mr-1" size={14} />}
                <span className={kpi.trendUp ? "text-emerald-500" : "text-rose-500"}>{kpi.trend}</span>
                <span className="text-muted-foreground ml-1">since last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sales Overview</CardTitle>
            <Button variant="outline" size="sm">Weekly</Button>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "8px" }}
                  itemStyle={{ color: "#3b82f6" }}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Sales</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate("/reports")}>View All</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">JD</div>
                  <div>
                    <div className="text-sm font-medium">John Doe</div>
                    <div className="text-xs text-muted-foreground">2 mins ago</div>
                  </div>
                </div>
                <div className="text-sm font-bold">+$245.00</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
