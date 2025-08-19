import { Card, CardContent } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";

interface StatsCardsProps {
  stats: any;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const statsData = [
    {
      title: "Jami o'quvchilar",
      value: stats?.totalStudents || 0,
      icon: "fas fa-users",
      color: "bg-gradient-to-r from-primary-500 to-primary-600",
      change: "+5.4%",
      changeType: "increase" as const,
    },
    {
      title: "Bugungi kelganlar",
      value: stats?.presentToday || 0,
      icon: "fas fa-user-check",
      color: "bg-gradient-to-r from-success-500 to-success-600",
      change: "+2.1%",
      changeType: "increase" as const,
    },
    {
      title: "Bugungi kelmaganlar",
      value: stats?.absentToday || 0,
      icon: "fas fa-user-times",
      color: "bg-gradient-to-r from-destructive-500 to-destructive-600",
      change: "-1.2%",
      changeType: "decrease" as const,
    },
    {
      title: "O'rtacha davomat",
      value: stats?.todayAttendance || 0,
      icon: "fas fa-percentage",
      color: "bg-gradient-to-r from-info-500 to-info-600",
      change: "+0.8%",
      changeType: "increase" as const,
      suffix: "%",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statsData.map((stat, index) => (
        <Card
          key={index}
          className="card-hover stagger-animation"
          style={{ animationDelay: `${index * 0.1}s` }}
          data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <div
                  className={`flex items-center mt-2 text-sm ${
                    stat.changeType === "increase"
                      ? "text-success"
                      : "text-destructive"
                  }`}
                >
                  <i
                    className={`fas fa-arrow-${
                      stat.changeType === "increase" ? "up" : "down"
                    } mr-1`}
                  ></i>
                  {stat.change} o'tgan oydan
                </div>
              </div>
              <div
                className={`w-16 h-16 ${stat.color} rounded-xl flex items-center justify-center shadow-lg animate-float`}
              >
                <i className={`${stat.icon} text-2xl text-white`}></i>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
