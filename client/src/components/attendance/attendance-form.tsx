import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertAttendanceSchema } from "@shared/schema";
import { useCreateAttendance } from "@/hooks/use-attendance";
import { useStudents } from "@/hooks/use-students";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = insertAttendanceSchema.extend({
  date: z.string().min(1, "Sana kiritilishi shart"),
});

type FormData = z.infer<typeof formSchema>;

export function AttendanceForm() {
  const { toast } = useToast();
  const createAttendanceMutation = useCreateAttendance();
  const { data: students = [] } = useStudents();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentId: 0,
      studentName: "",
      class: "",
      date: new Date().toISOString().split('T')[0],
      status: "present",
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
    },
  });

  const selectedStudentId = form.watch("studentId");
  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Update student name and class when student changes
  if (selectedStudent && form.getValues("studentName") !== selectedStudent.fullName) {
    form.setValue("studentName", selectedStudent.fullName);
    form.setValue("class", selectedStudent.class);
  }

  const onSubmit = async (data: FormData) => {
    try {
      await createAttendanceMutation.mutateAsync(data);
      toast({
        title: "Muvaffaqiyat!",
        description: "Davomat muvaffaqiyatli belgilandi.",
      });
      form.reset({
        studentId: 0,
        studentName: "",
        class: "",
        date: new Date().toISOString().split('T')[0],
        status: "present",
        time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (error) {
      toast({
        title: "Xatolik!",
        description: "Davomat belgilashda xatolik yuz berdi.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <CardTitle className="flex items-center">
          <i className="fas fa-edit text-primary mr-2"></i>
          Tezkor davomat kiritish
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="studentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>O'quvchi</FormLabel>
                    <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString()}>
                      <FormControl>
                        <SelectTrigger data-testid="select-student">
                          <SelectValue placeholder="O'quvchini tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {students.map((student) => (
                          <SelectItem key={student.id} value={student.id.toString()}>
                            {student.fullName} ({student.class})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="class"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sinf</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly className="bg-muted" data-testid="input-class" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sana</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} data-testid="input-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Holat</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-status">
                          <SelectValue placeholder="Holatni tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="present">Keldi</SelectItem>
                        <SelectItem value="absent">Kelmadi</SelectItem>
                        <SelectItem value="late">Kechikdi</SelectItem>
                        <SelectItem value="excused">Uzrli</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vaqt</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} data-testid="input-time" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="flex justify-end pt-4">
              <Button 
                type="submit" 
                disabled={createAttendanceMutation.isPending}
                data-testid="button-save-attendance"
              >
                {createAttendanceMutation.isPending ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Saqlanmoqda...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save mr-2"></i>
                    Saqlash
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
