import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { useUpdateAttendance } from "@/hooks/use-attendance";
import { useToast } from "@/hooks/use-toast";
import type { Attendance } from "@shared/schema";

interface AttendanceTableProps {
  attendance: Attendance[];
  loading: boolean;
}

export function AttendanceTable({ attendance, loading }: AttendanceTableProps) {
  const { toast } = useToast();
  const updateAttendanceMutation = useUpdateAttendance();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-success-100 text-success-800">Keldi</Badge>;
      case 'absent':
        return <Badge className="bg-destructive-100 text-destructive-800">Kelmadi</Badge>;
      case 'late':
        return <Badge className="bg-warning-100 text-warning-800">Kechikdi</Badge>;
      case 'excused':
        return <Badge className="bg-info-100 text-info-800">Uzrli</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const handleStatusUpdate = async (attendanceId: number, newStatus: string) => {
    try {
      await updateAttendanceMutation.mutateAsync({
        id: attendanceId,
        data: { status: newStatus }
      });
      toast({
        title: "Muvaffaqiyat!",
        description: "Davomat holati yangilandi.",
      });
    } catch (error) {
      toast({
        title: "Xatolik!",
        description: "Davomat holatini yangilashda xatolik yuz berdi.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <LoadingSkeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <LoadingSkeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="animate-scale-in">
      <CardHeader>
        <CardTitle className="flex items-center">
          <i className="fas fa-calendar-check mr-2 text-success"></i>
          Bugungi davomat
          <Badge variant="secondary" className="ml-2">
            {new Date().toLocaleDateString()}
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>O'quvchi</TableHead>
                <TableHead>Sinf</TableHead>
                <TableHead>Holat</TableHead>
                <TableHead>Vaqt</TableHead>
                <TableHead>Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.map((record, index) => (
                <TableRow 
                  key={record.id} 
                  className="table-row stagger-animation"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  data-testid={`row-attendance-${record.id}`}
                >
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {record.studentName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{record.studentName}</div>
                        <div className="text-sm text-muted-foreground">ID: {record.studentId}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-primary-100 text-primary-800">
                      {record.class}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(record.status)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {record.time || '-'}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(record.id, 'present')}
                          disabled={updateAttendanceMutation.isPending}
                          className="text-success hover:text-success/90"
                          data-testid={`button-mark-present-${record.id}`}
                        >
                          <i className="fas fa-check"></i>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(record.id, 'absent')}
                          disabled={updateAttendanceMutation.isPending}
                          className="text-destructive hover:text-destructive/90"
                          data-testid={`button-mark-absent-${record.id}`}
                        >
                          <i className="fas fa-times"></i>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(record.id, 'late')}
                          disabled={updateAttendanceMutation.isPending}
                          className="text-warning hover:text-warning/90"
                          data-testid={`button-mark-late-${record.id}`}
                        >
                          <i className="fas fa-clock"></i>
                        </Button>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {attendance.length === 0 && (
          <div className="p-12 text-center">
            <i className="fas fa-calendar-times text-4xl text-muted-foreground mb-4"></i>
            <h3 className="text-lg font-semibold text-foreground mb-2">Davomat ma'lumotlari topilmadi</h3>
            <p className="text-muted-foreground">Ushbu sana uchun davomat belgilanmagan</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
