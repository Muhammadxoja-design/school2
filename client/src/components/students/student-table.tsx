import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { StudentCard } from "./student-card";
import { useState } from "react";
import type { Student } from "@shared/schema";

interface StudentTableProps {
  students: Student[];
  loading: boolean;
  searchTerm: string;
  selectedClass: string;
}

export function StudentTable({ students, loading, searchTerm, selectedClass }: StudentTableProps) {
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.pinfl.includes(searchTerm);
    const matchesClass = selectedClass === "all" || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  if (loading) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <LoadingSkeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <LoadingSkeleton className="w-12 h-12 rounded-full" />
                <div className="flex-1 space-y-2">
                  <LoadingSkeleton className="h-4 w-3/4" />
                  <LoadingSkeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const getGenderBadgeColor = (gender: string) => {
    return gender === 'Мужской' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800';
  };

  const getClassBadgeColor = (className: string) => {
    const colors = [
      'bg-primary-100 text-primary-800',
      'bg-success-100 text-success-800',
      'bg-warning-100 text-warning-800',
      'bg-info-100 text-info-800'
    ];
    return colors[Math.abs(className.charCodeAt(0)) % colors.length];
  };

  return (
    <Card className="animate-scale-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <i className="fas fa-users mr-2 text-primary"></i>
            O'quvchilar ro'yxati
            <Badge variant="secondary" className="ml-2">
              {filteredStudents.length} o'quvchi
            </Badge>
          </CardTitle>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "table" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("table")}
              data-testid="button-table-view"
            >
              <i className="fas fa-list mr-1"></i>
              Jadval
            </Button>
            <Button
              variant={viewMode === "cards" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("cards")}
              data-testid="button-card-view"
            >
              <i className="fas fa-th-large mr-1"></i>
              Kartalar
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        {viewMode === "table" ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>O'quvchi</TableHead>
                  <TableHead>Sinf</TableHead>
                  <TableHead>Tug'ilgan sana</TableHead>
                  <TableHead>Jinsi</TableHead>
                  <TableHead>Hujjat</TableHead>
                  <TableHead>Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map((student, index) => (
                  <TableRow 
                    key={student.id} 
                    className="table-row stagger-animation"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    data-testid={`row-student-${student.id}`}
                  >
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {student.fullName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{student.fullName}</div>
                          <div className="text-sm text-muted-foreground">PINFL: {student.pinfl}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getClassBadgeColor(student.class)}>
                        {student.class}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(student.birthDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge className={getGenderBadgeColor(student.gender)}>
                        {student.gender === 'Мужской' ? 'Erkak' : 'Ayol'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {student.documentSeries} {student.documentNumber}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-primary hover:text-primary/90"
                          data-testid={`button-view-${student.id}`}
                        >
                          <i className="fas fa-eye mr-1"></i>
                          Ko'rish
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-warning hover:text-warning/90"
                          data-testid={`button-edit-${student.id}`}
                        >
                          <i className="fas fa-edit mr-1"></i>
                          Tahrirlash
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student, index) => (
              <StudentCard 
                key={student.id} 
                student={student} 
                index={index}
              />
            ))}
          </div>
        )}
        
        {filteredStudents.length === 0 && (
          <div className="p-12 text-center">
            <i className="fas fa-search text-4xl text-muted-foreground mb-4"></i>
            <h3 className="text-lg font-semibold text-foreground mb-2">O'quvchilar topilmadi</h3>
            <p className="text-muted-foreground">Qidiruv shartlaringizni o'zgartirib ko'ring</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
