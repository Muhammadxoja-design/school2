import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendanceTable } from "@/components/attendance/attendance-table";
import { AttendanceForm } from "@/components/attendance/attendance-form";
import { useAttendance, useAttendanceStatistics } from "@/hooks/use-attendance";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState<string>("");
  
  const { data: attendance = [], isLoading } = useAttendance(selectedDate, selectedClass);
  const { data: stats } = useAttendanceStatistics();

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="animate-slide-up">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Davomat tizimi</h2>
              <p className="text-muted-foreground">O'quvchilar davomatini kuzatish va boshqarish</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-48"
                data-testid="input-attendance-date"
              />
              
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-48" data-testid="select-attendance-class">
                  <SelectValue placeholder="Barcha sinflar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barcha sinflar</SelectItem>
                  <SelectItem value="7-J">7-J sinf</SelectItem>
                  <SelectItem value="2-E">2-E sinf</SelectItem>
                  <SelectItem value="8-I">8-I sinf</SelectItem>
                  <SelectItem value="4-I">4-I sinf</SelectItem>
                </SelectContent>
              </Select>
              
              <Button className="bg-primary text-white hover:bg-primary/90" data-testid="button-mark-attendance">
                <i className="fas fa-check-circle mr-2"></i>
                Davomat belgilash
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="animate-scale-in">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Bugungi kelganlar</p>
                <p className="text-3xl font-bold text-success mt-1">
                  <AnimatedCounter value={stats?.present || 0} />
                </p>
                <p className="text-success text-sm mt-1">{stats?.presentPercentage || 0}% dan</p>
              </div>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-user-check text-success"></i>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Kelmaganlar</p>
                <p className="text-3xl font-bold text-destructive mt-1">
                  <AnimatedCounter value={stats?.absent || 0} />
                </p>
                <p className="text-destructive text-sm mt-1">{stats?.absentPercentage || 0}% dan</p>
              </div>
              <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-user-times text-destructive"></i>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Kechikganlar</p>
                <p className="text-3xl font-bold text-warning mt-1">
                  <AnimatedCounter value={stats?.late || 0} />
                </p>
                <p className="text-warning text-sm mt-1">{stats?.latePercentage || 0}% dan</p>
              </div>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-clock text-warning"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceTable attendance={attendance} loading={isLoading} />
        </div>
        
        <div className="space-y-6">
          {/* Quick Mark Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tezkor belgilash</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Select>
                  <SelectTrigger data-testid="select-quick-class">
                    <SelectValue placeholder="Sinfni tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7-J">7-J</SelectItem>
                    <SelectItem value="2-E">2-E</SelectItem>
                    <SelectItem value="8-I">8-I</SelectItem>
                    <SelectItem value="4-I">4-I</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="w-full" data-testid="button-mark-all-present">
                  Barchani kelgan deb belgilash
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tezkor amallar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-export-attendance">
                  <i className="fas fa-download mr-2"></i>
                  Davomatni eksport qilish
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-attendance-report">
                  <i className="fas fa-chart-bar mr-2"></i>
                  Hisobot yaratish
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-send-notifications">
                  <i className="fas fa-bell mr-2"></i>
                  Xabar yuborish
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Attendance Entry */}
      <AttendanceForm />
    </div>
  );
}
