import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AttendanceChart } from "@/components/charts/attendance-chart";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ProgressRing } from "@/components/ui/progress-ring";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { useState } from "react";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("30");
  
  const { data: overviewStats, isLoading } = useQuery({
    queryKey: ["/api/statistics/overview"],
    queryFn: async () => {
      const res = await fetch("/api/statistics/overview");
      if (!res.ok) throw new Error("Failed to fetch overview statistics");
      return res.json();
    },
  });

  const { data: attendanceStats } = useQuery({
    queryKey: ["/api/statistics/attendance"],
    queryFn: async () => {
      const res = await fetch("/api/statistics/attendance");
      if (!res.ok) throw new Error("Failed to fetch attendance statistics");
      return res.json();
    },
  });

  const { data: classes = [] } = useQuery({
    queryKey: ["/api/classes"],
    queryFn: async () => {
      const res = await fetch("/api/classes");
      if (!res.ok) throw new Error("Failed to fetch classes");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <LoadingSkeleton className="h-8 w-48 mb-4" />
            <LoadingSkeleton className="h-4 w-96" />
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <LoadingSkeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="animate-slide-up">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Statistika va hisobotlar</h2>
              <p className="text-muted-foreground">Maktab faoliyatining tahlili va ko'rsatkichlari</p>
            </div>
            
            <div className="flex gap-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-48" data-testid="select-time-range">
                  <SelectValue placeholder="Vaqt oralig'i" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">So'nggi 7 kun</SelectItem>
                  <SelectItem value="30">So'nggi 30 kun</SelectItem>
                  <SelectItem value="90">So'nggi 3 oy</SelectItem>
                  <SelectItem value="365">So'nggi yil</SelectItem>
                </SelectContent>
              </Select>
              
              <Button className="bg-primary text-white hover:bg-primary/90" data-testid="button-download-report">
                <i className="fas fa-download mr-2"></i>
                Hisobot yuklab olish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="animate-scale-in">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">O'rtacha davomat</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  <AnimatedCounter value={92} suffix="%" />
                </p>
                <div className="flex items-center mt-2">
                  <i className="fas fa-arrow-up text-success text-sm mr-1"></i>
                  <span className="text-success text-sm">+2.5%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-calendar-check text-primary"></i>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-end justify-between h-8 space-x-1">
                {[85, 90, 88, 95, 89, 94, 92].map((value, index) => (
                  <div
                    key={index}
                    className="bg-primary/20 w-2 rounded-sm animate-slide-up"
                    style={{ 
                      height: `${(value / 100) * 32}px`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Umumiy baho</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  <AnimatedCounter value={4.3} />
                </p>
                <div className="flex items-center mt-2">
                  <i className="fas fa-arrow-up text-success text-sm mr-1"></i>
                  <span className="text-success text-sm">+0.2</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-star text-success"></i>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-end justify-between h-8 space-x-1">
                {[4.1, 4.2, 4.0, 4.5, 4.3, 4.4, 4.3].map((value, index) => (
                  <div
                    key={index}
                    className="bg-success/20 w-2 rounded-sm animate-slide-up"
                    style={{ 
                      height: `${((value - 3) / 2) * 32}px`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Faol o'qituvchilar</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  <AnimatedCounter value={overviewStats?.totalTeachers || 145} />
                </p>
                <div className="flex items-center mt-2">
                  <i className="fas fa-minus text-muted-foreground text-sm mr-1"></i>
                  <span className="text-muted-foreground text-sm">0%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-chalkboard-teacher text-warning"></i>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-end justify-between h-8 space-x-1">
                {[145, 145, 145, 145, 145, 145, 145].map((_, index) => (
                  <div
                    key={index}
                    className="bg-warning/20 w-2 h-6 rounded-sm animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Yangi o'quvchilar</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  <AnimatedCounter value={126} />
                </p>
                <div className="flex items-center mt-2">
                  <i className="fas fa-arrow-up text-success text-sm mr-1"></i>
                  <span className="text-success text-sm">+15%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-info/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-user-plus text-info"></i>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-end justify-between h-8 space-x-1">
                {[90, 105, 95, 126, 115, 120, 110].map((value, index) => (
                  <div
                    key={index}
                    className="bg-info/20 w-2 rounded-sm animate-slide-up"
                    style={{ 
                      height: `${(value / 130) * 32}px`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart />
        
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center">
              <i className="fas fa-chart-pie text-success mr-2"></i>
              Baholar taqsimoti
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center mb-6">
              <ProgressRing percentage={85} size={160} />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-foreground">A'lo (5)</span>
                </div>
                <span className="font-semibold text-foreground">35%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-foreground">Yaxshi (4)</span>
                </div>
                <span className="font-semibold text-foreground">42%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-foreground">Qoniqarli (3)</span>
                </div>
                <span className="font-semibold text-foreground">20%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-destructive rounded-full"></div>
                  <span className="text-foreground">Qoniqarsiz (2)</span>
                </div>
                <span className="font-semibold text-foreground">3%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center">
            <i className="fas fa-analytics text-primary mr-2"></i>
            Batafsil tahlil
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Subject Performance */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground mb-4">Fan bo'yicha natijalar</h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-calculator text-primary text-sm"></i>
                    </div>
                    <span className="text-foreground">Matematika</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">4.5</p>
                    <p className="text-success text-xs">+0.3</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-book text-success text-sm"></i>
                    </div>
                    <span className="text-foreground">O'zbek tili</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">4.3</p>
                    <p className="text-success text-xs">+0.1</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                      <i className="fas fa-language text-warning text-sm"></i>
                    </div>
                    <span className="text-foreground">Ingliz tili</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">4.1</p>
                    <p className="text-destructive text-xs">-0.1</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Class Comparison */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground mb-4">Sinflar taqqoslash</h4>
              
              <div className="space-y-3">
                {classes.slice(0, 3).map((classData: any, index: number) => (
                  <div key={classData.id} className="p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-foreground font-medium">{classData.name}</span>
                      <span className="font-semibold text-foreground">{classData.averageGrade || "4.2"}</span>
                    </div>
                    <div className="bg-border rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          index === 0 ? 'bg-success' : 
                          index === 1 ? 'bg-primary' : 
                          'bg-warning'
                        }`}
                        style={{ width: `${((parseFloat(classData.averageGrade) || 4.2) - 3) / 2 * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Trends */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground mb-4">Oylik tendensiyalar</h4>
              
              <div className="space-y-4">
                <div className="text-center p-4 bg-gradient-to-r from-success/10 to-primary/10 rounded-lg">
                  <i className="fas fa-trophy text-2xl text-success mb-2"></i>
                  <p className="text-success font-semibold">Eng yaxshi oy</p>
                  <p className="text-muted-foreground text-sm">Dekabr 2023</p>
                  <p className="text-success font-bold text-lg">4.7</p>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <i className="fas fa-arrow-up text-success mb-1"></i>
                    <p className="text-muted-foreground text-sm">Yaxshilanish</p>
                    <p className="font-bold text-success">+5.2%</p>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <i className="fas fa-target text-primary mb-1"></i>
                    <p className="text-muted-foreground text-sm">Maqsad</p>
                    <p className="font-bold text-primary">4.5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
