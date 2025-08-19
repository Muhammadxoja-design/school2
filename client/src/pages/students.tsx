import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StudentTable } from "@/components/students/student-table";
import { AddStudentModal } from "@/components/students/add-student-modal";
import { useStudents } from "@/hooks/use-students";
import { Card, CardContent } from "@/components/ui/card";

export default function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [showAddModal, setShowAddModal] = useState(false);
  
  const { data: students = [], isLoading } = useStudents(searchTerm, selectedClass);

  const uniqueClasses = [...new Set(students.map(s => s.class))].sort();

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="animate-slide-up">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">O'quvchilar ro'yxati</h2>
              <p className="text-muted-foreground">Barcha o'quvchilar va ularning ma'lumotlari</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-48" data-testid="select-class-filter">
                    <i className="fas fa-filter mr-2 text-muted-foreground"></i>
                    <SelectValue placeholder="Barcha sinflar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Barcha sinflar</SelectItem>
                    {uniqueClasses.map(className => (
                      <SelectItem key={className} value={className}>{className}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="relative">
                <Input
                  type="text"
                  placeholder="O'quvchi qidirish..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                  data-testid="input-student-search"
                />
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
              </div>
              
              <Button 
                onClick={() => setShowAddModal(true)}
                className="animate-bounce-in"
                data-testid="button-add-student"
              >
                <i className="fas fa-plus mr-2"></i>
                Yangi o'quvchi
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <StudentTable 
        students={students} 
        loading={isLoading}
        searchTerm={searchTerm}
        selectedClass={selectedClass}
      />

      {/* Add Student Modal */}
      <AddStudentModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal} 
      />
    </div>
  );
}
