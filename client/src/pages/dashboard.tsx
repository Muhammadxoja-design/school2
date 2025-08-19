import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ClassPerformance } from "@/components/dashboard/class-performance";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { AttendanceChart } from "@/components/charts/attendance-chart";

export default function Dashboard() {
  const { data: overview, isLoading } = useQuery({
    queryKey: ["/api/statistics/overview"],
    queryFn: async () => {
      const res = await fetch("/api/statistics/overview");
      if (!res.ok) throw new Error("Failed to fetch overview");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-2"></div>
          <div className="h-4 bg-muted rounded w-96"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Maktab boshqaruv tizimiga xush kelibsiz</p>
      </div>

      <StatsCards stats={overview} />
      <QuickActions />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart />
        
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center">
              <i className="fas fa-trophy text-warning mr-2"></i>
              Eng yaxshi sinflar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { class: "11-A", percentage: 96, position: 1 },
                { class: "10-B", percentage: 94, position: 2 },
                { class: "9-A", percentage: 92, position: 3 },
                { class: "8-I", percentage: 90, position: 4 },
                { class: "7-J", percentage: 89, position: 5 }
              ].map((item, index) => (
                <div 
                  key={item.class} 
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg stagger-animation"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                      item.position === 1 ? 'bg-yellow-500' : 
                      item.position === 2 ? 'bg-gray-400' : 
                      item.position === 3 ? 'bg-orange-600' : 
                      'bg-primary'
                    }`}>
                      {item.position}
                    </div>
                    <span className="font-medium text-foreground">Sinf {item.class}</span>
                  </div>
                  <span className="text-sm font-semibold text-primary">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <ClassPerformance />
    </div>
  );
}
