import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertStudentSchema } from "@shared/schema";
import { useCreateStudent } from "@/hooks/use-students";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

interface AddStudentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const formSchema = insertStudentSchema.extend({
  birthDate: z.string().min(1, "Tug'ilgan sana kiritilishi shart"),
});

type FormData = z.infer<typeof formSchema>;

export function AddStudentModal({ open, onOpenChange }: AddStudentModalProps) {
  const { toast } = useToast();
  const createStudentMutation = useCreateStudent();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      birthDate: "",
      gender: "",
      nationality: "Узбек",
      citizenship: "УЗБЕКИСТАН",
      pinfl: "",
      documentType: "Свидетельство о рождении",
      documentSeries: "",
      documentNumber: "",
      issuedBy: "ЗАГС",
      organization: "1-sonli umumiy o'rta ta'lim maktabi",
      inn: "300454581",
      region: "Ферганская",
      district: "Алтыарыкский",
      class: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await createStudentMutation.mutateAsync(data);
      toast({
        title: "Muvaffaqiyat!",
        description: "Yangi o'quvchi muvaffaqiyatli qo'shildi.",
      });
      form.reset();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Xatolik!",
        description: "O'quvchi qo'shishda xatolik yuz berdi.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <i className="fas fa-user-plus mr-2 text-primary"></i>
            Yangi o'quvchi qo'shish
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>To'liq ism</FormLabel>
                    <FormControl>
                      <Input placeholder="To'liq ismni kiriting" {...field} data-testid="input-full-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tug'ilgan sana</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} data-testid="input-birth-date" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Jinsi</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-gender">
                          <SelectValue placeholder="Jinsni tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Мужской">Erkak</SelectItem>
                        <SelectItem value="Женский">Ayol</SelectItem>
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-class">
                          <SelectValue placeholder="Sinfni tanlang" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1-A">1-A</SelectItem>
                        <SelectItem value="1-B">1-B</SelectItem>
                        <SelectItem value="2-A">2-A</SelectItem>
                        <SelectItem value="2-B">2-B</SelectItem>
                        <SelectItem value="2-E">2-E</SelectItem>
                        <SelectItem value="3-A">3-A</SelectItem>
                        <SelectItem value="4-I">4-I</SelectItem>
                        <SelectItem value="7-J">7-J</SelectItem>
                        <SelectItem value="8-I">8-I</SelectItem>
                        <SelectItem value="9-A">9-A</SelectItem>
                        <SelectItem value="10-B">10-B</SelectItem>
                        <SelectItem value="11-A">11-A</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pinfl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>PINFL</FormLabel>
                    <FormControl>
                      <Input placeholder="Shaxsiy identifikatsiya raqami" {...field} data-testid="input-pinfl" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="documentNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hujjat raqami</FormLabel>
                    <FormControl>
                      <Input placeholder="Hujjat raqamini kiriting" {...field} data-testid="input-document-number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="documentSeries"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hujjat seriyasi</FormLabel>
                    <FormControl>
                      <Input placeholder="Hujjat seriyasini kiriting" {...field} data-testid="input-document-series" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nationality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Millati</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-nationality" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end space-x-4 pt-6 border-t">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel"
              >
                Bekor qilish
              </Button>
              <Button 
                type="submit" 
                disabled={createStudentMutation.isPending}
                data-testid="button-save-student"
              >
                {createStudentMutation.isPending ? (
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
      </DialogContent>
    </Dialog>
  );
}
