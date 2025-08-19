import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";

export function AttendanceChart() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  // Mock weekly attendance data
  const weeklyData = [
    { day: "Dush", value: 95, students: 2765 },
    { day: "Sesh", value: 92, students: 2678 },
    { day: "Chor", value: 88, students: 2560 },
    { day: "Pay", value: 94, students: 2735 },
    { day: "Jum", value: 89, students: 2590 },
    { day: "Shan", value: 96, students: 2798 },
    { day: "Yak", value: 91, students: 2650 },
  ];

  const maxValue = Math.max(...weeklyData.map(d => d.value));

  return (
    <Card className={`chart-animation ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <i className="fas fa-chart-line text-primary mr-2"></i>
          Haftalik davomat tendensiyasi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-end justify-between space-x-2 mb-4">
          {weeklyData.map((data, index) => (
            <div key={data.day} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gradient-to-t from-primary-500 to-primary-300 rounded-t transition-all duration-1000 ease-out hover:shadow-lg cursor-pointer group relative"
                style={{
                  height: isVisible ? `${(data.value / maxValue) * 200}px` : "0px",
                  transitionDelay: `${index * 100}ms`,
                }}
                data-testid={`chart-bar-${data.day}`}
              >
                {/* Tooltip on hover */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-foreground text-background px-2 py-1 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {data.students} o'quvchi
                </div>
              </div>
              <span className="text-xs text-muted-foreground mt-2 font-medium">
                {data.day}
              </span>
              <span className="text-xs font-semibold text-primary">
                {data.value}%
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 text-center border-t pt-4">
          <div>
            <p className="text-success font-bold text-lg">96%</p>
            <p className="text-muted-foreground text-sm">Eng yuqori</p>
          </div>
          <div>
            <p className="text-foreground font-bold text-lg">92%</p>
            <p className="text-muted-foreground text-sm">O'rtacha</p>
          </div>
          <div>
            <p className="text-destructive font-bold text-lg">88%</p>
            <p className="text-muted-foreground text-sm">Eng past</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
