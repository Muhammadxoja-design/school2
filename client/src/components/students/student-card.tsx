import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Student } from "@shared/schema";

interface StudentCardProps {
  student: Student;
  index: number;
}

export function StudentCard({ student, index }: StudentCardProps) {
  const getGenderIcon = (gender: string) => {
    return gender === 'Мужской' ? 'fas fa-mars text-blue-500' : 'fas fa-venus text-pink-500';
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
    <Card 
      className="card-hover stagger-animation"
      style={{ animationDelay: `${index * 0.1}s` }}
      data-testid={`card-student-${student.id}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
            {student.fullName.charAt(0)}
          </div>
          
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <Badge className={getClassBadgeColor(student.class)}>
                {student.class}
              </Badge>
              <i className={getGenderIcon(student.gender)}></i>
            </div>
            
            {/* Name */}
            <h3 className="font-semibold text-foreground text-lg mb-2 truncate">
              {student.fullName}
            </h3>
            
            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-calendar mr-2 w-4"></i>
                <span>{new Date(student.birthDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-id-card mr-2 w-4"></i>
                <span className="truncate">{student.pinfl}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-map-marker-alt mr-2 w-4"></i>
                <span>{student.region}, {student.district}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-file-alt mr-2 w-4"></i>
                <span>{student.documentSeries} {student.documentNumber}</span>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                data-testid={`button-view-card-${student.id}`}
              >
                <i className="fas fa-eye mr-1"></i>
                Ko'rish
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                data-testid={`button-edit-card-${student.id}`}
              >
                <i className="fas fa-edit mr-1"></i>
                Tahrirlash
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
