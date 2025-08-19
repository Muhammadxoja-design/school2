import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function SchoolInfo() {
  const { data: schoolInfo, isLoading } = useQuery({
    queryKey: ["/api/school-info"],
    queryFn: async () => {
      const res = await fetch("/api/school-info");
      if (!res.ok) throw new Error("Failed to fetch school info");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-6">
            <LoadingSkeleton className="h-8 w-48 mb-4" />
            <LoadingSkeleton className="h-4 w-96" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LoadingSkeleton className="h-80 w-full" />
              <div className="space-y-4">
                <LoadingSkeleton className="h-8 w-3/4" />
                <LoadingSkeleton className="h-20 w-full" />
                <div className="grid grid-cols-2 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <LoadingSkeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="animate-slide-up">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Maktab ma'lumotlari</h2>
              <p className="text-muted-foreground">Ta'lim muassasasi haqida to'liq ma'lumot</p>
            </div>
            
            <Button data-testid="button-edit-school-info">
              <i className="fas fa-edit mr-2"></i>
              Ma'lumotni tahrirlash
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* School Overview */}
      <Card className="animate-fade-in">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="School building" 
                className="w-full h-80 object-cover rounded-xl shadow-lg" 
              />
            </div>
            
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {schoolInfo?.name || "1-sonli umumiy o'rta ta'lim maktabi"}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Maktabimiz {schoolInfo?.established || 1970}-yilda tashkil etilgan bo'lib, bugungi kunda zamonaviy ta'lim berish bilan shug'ullanadi. 
                  Bizning maqsadimiz har bir o'quvchining shaxsiy va akademik rivojlanishiga yordam berish.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Tashkil etilgan</p>
                  <p className="text-xl font-semibold text-foreground">{schoolInfo?.established || 1970}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">O'quvchilar soni</p>
                  <p className="text-xl font-semibold text-foreground">{schoolInfo?.totalStudents || 2954}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">O'qituvchilar</p>
                  <p className="text-xl font-semibold text-foreground">{schoolInfo?.totalTeachers || 145}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">Sinflar</p>
                  <p className="text-xl font-semibold text-foreground">{schoolInfo?.totalClasses || 72}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center">
            <i className="fas fa-address-card text-primary mr-2"></i>
            Aloqa ma'lumotlari
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-map-marker-alt text-primary"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Manzil</h4>
                  <p className="text-muted-foreground">
                    {schoolInfo?.address || "Ферганская область, Алтыарыкский район, O'zbekiston, 150100"}
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-phone text-success"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Telefon</h4>
                  <p className="text-muted-foreground">{schoolInfo?.phone || "+998 (73) 123-45-67"}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-envelope text-warning"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Elektron pochta</h4>
                  <p className="text-muted-foreground">{schoolInfo?.email || "info@school1.uz"}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-info/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-globe text-info"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Veb-sayt</h4>
                  <p className="text-muted-foreground">{schoolInfo?.website || "www.school1-altiarik.uz"}</p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="w-full h-80 bg-muted rounded-xl flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <i className="fas fa-map text-4xl mb-4"></i>
                  <p className="font-medium">Maktab joylashuvi xaritasi</p>
                  <p className="text-sm">Interactive map will be displayed here</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Administrative Information */}
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center">
            <i className="fas fa-users-cog text-primary mr-2"></i>
            Ma'muriy ma'lumotlar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=120" 
                alt="Director" 
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" 
              />
              <h4 className="font-semibold text-foreground mb-1">
                {schoolInfo?.directorName || "Karimov Anvar Sharipovich"}
              </h4>
              <p className="text-primary text-sm font-medium mb-2">Maktab direktori</p>
              <p className="text-muted-foreground text-xs">Ish tajribasi: 15 yil</p>
            </div>
            
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <img 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=120" 
                alt="Deputy director" 
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" 
              />
              <h4 className="font-semibold text-foreground mb-1">Abdullayeva Shahlo Rustamovna</h4>
              <p className="text-success text-sm font-medium mb-2">Direktor o'rinbosari</p>
              <p className="text-muted-foreground text-xs">O'quv ishlari bo'yicha</p>
            </div>
            
            <div className="text-center p-6 bg-muted/50 rounded-xl">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=120" 
                alt="Counselor" 
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" 
              />
              <h4 className="font-semibold text-foreground mb-1">Nematov Jasur Karimovich</h4>
              <p className="text-warning text-sm font-medium mb-2">Tarbiyachi</p>
              <p className="text-muted-foreground text-xs">Tarbiya ishlari bo'yicha</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* School Facilities */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center">
            <i className="fas fa-building text-primary mr-2"></i>
            Maktab imkoniyatlari
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-primary/5 rounded-xl">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-chalkboard text-primary text-2xl"></i>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Sinflar</h4>
              <p className="text-3xl font-bold text-primary">{schoolInfo?.totalClasses || 72}</p>
              <p className="text-muted-foreground text-sm">Ta'lim xonalari</p>
            </div>
            
            <div className="text-center p-4 bg-success/5 rounded-xl">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-flask text-success text-2xl"></i>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Laboratoriyalar</h4>
              <p className="text-3xl font-bold text-success">6</p>
              <p className="text-muted-foreground text-sm">Fan laboratoriyalari</p>
            </div>
            
            <div className="text-center p-4 bg-warning/5 rounded-xl">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-dumbbell text-warning text-2xl"></i>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Sport zali</h4>
              <p className="text-3xl font-bold text-warning">2</p>
              <p className="text-muted-foreground text-sm">Jismoniy tarbiya</p>
            </div>
            
            <div className="text-center p-4 bg-info/5 rounded-xl">
              <div className="w-16 h-16 bg-info/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-book text-info text-2xl"></i>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Kutubxona</h4>
              <p className="text-3xl font-bold text-info">15,000+</p>
              <p className="text-muted-foreground text-sm">Kitoblar</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
