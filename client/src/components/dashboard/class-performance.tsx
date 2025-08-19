import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export function ClassPerformance() {
  const { data: classes = [], isLoading } = useQuery({
    queryKey: ["/api/classes"],
    queryFn: async () => {
      const res = await fetch("/api/classes");
      if (!res.ok) throw new Error("Failed to fetch classes");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {[...Array(6)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <LoadingSkeleton className="h-6 w-20 mb-4" />
              <div className="flex justify-center mb-4">
                <LoadingSkeleton className="w-24 h-24 rounded-full" />
              </div>
              <div className="space-y-2">
                <LoadingSkeleton className="h-4 w-full" />
                <LoadingSkeleton className="h-4 w-3/4" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Mock data for demonstration - in a real app this would come from the API
  const mockClassData = [
    { id: 1, name: "7-J", teacher: "Karimova M.", studentCount: 28, averageAttendance: 93, presentToday: 26, absentToday: 2 },
    { id: 2, name: "2-E", teacher: "Abdullayeva S.", studentCount: 24, averageAttendance: 96, presentToday: 23, absentToday: 1 },
    { id: 3, name: "8-I", teacher: "Nematov J.", studentCount: 30, averageAttendance: 90, presentToday: 27, absentToday: 3 },
    { id: 4, name: "4-I", teacher: "Rustamov A.", studentCount: 26, averageAttendance: 89, presentToday: 23, absentToday: 3 },
    { id: 5, name: "9-A", teacher: "Karimov B.", studentCount: 27, averageAttendance: 94, presentToday: 25, absentToday: 2 },
    { id: 6, name: "10-B", teacher: "Nazarov S.", studentCount: 23, averageAttendance: 87, presentToday: 20, absentToday: 3 },
  ];

  const getGradientColor = (index: number) => {
    const gradients = [
      "from-primary-500 to-primary-700",
      "from-success-500 to-success-700",
      "from-warning-500 to-warning-700",
      "from-info-500 to-info-700",
      "from-purple-500 to-purple-700",
      "from-pink-500 to-pink-700",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {mockClassData.map((classData, index) => (
        <Card
          key={classData.id}
          className="card-hover stagger-animation"
          style={{ animationDelay: `${index * 0.1}s` }}
          data-testid={`card-class-${classData.name}`}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${getGradientColor(index)} rounded-lg flex items-center justify-center`}>
                  <span className="text-white font-bold">{classData.name}</span>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{classData.name} sinfi</h3>
                  <p className="text-sm text-muted-foreground">Ustoz: {classData.teacher}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" data-testid={`button-class-menu-${classData.name}`}>
                <i className="fas fa-ellipsis-v"></i>
              </Button>
            </div>

            <div className="flex items-center justify-center mb-4">
              <ProgressRing percentage={classData.averageAttendance} size={100} />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">O'quvchilar soni:</span>
                <span className="font-semibold text-foreground">{classData.studentCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Bugungi davomat:</span>
                <span className="font-semibold text-success">
                  {classData.presentToday}/{classData.studentCount} ({Math.round((classData.presentToday / classData.studentCount) * 100)}%)
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">O'rtacha baho:</span>
                <span className="font-semibold text-foreground">4.{Math.floor(Math.random() * 5) + 1}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
                <div className="w-6 h-6 rounded-full border-2 border-white bg-muted flex items-center justify-center">
                  <span className="text-xs font-medium text-muted-foreground">+{classData.studentCount - 3}</span>
                </div>
              </div>

              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/90" data-testid={`button-view-class-${classData.name}`}>
                Batafsil →
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
