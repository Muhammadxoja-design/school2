import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export function QuickActions() {
  const { toast } = useToast();

  const actions = [
    {
      icon: "fas fa-user-plus",
      label: "Yangi o'quvchi",
      color: "bg-primary-500 hover:bg-primary-600",
      action: () => toast({ title: "Yangi o'quvchi qo'shish", description: "Yangi o'quvchi qo'shish oynasi ochildi" }),
    },
    {
      icon: "fas fa-calendar-plus",
      label: "Davomat belgilash",
      color: "bg-success-500 hover:bg-success-600",
      action: () => toast({ title: "Davomat belgilash", description: "Davomat belgilash sahifasiga o'tildi" }),
    },
    {
      icon: "fas fa-file-export",
      label: "Ma'lumot eksport",
      color: "bg-info-500 hover:bg-info-600",
      action: () => toast({ title: "Eksport", description: "Ma'lumotlar eksport qilindi" }),
    },
    {
      icon: "fas fa-chart-bar",
      label: "Hisobot yaratish",
      color: "bg-warning-500 hover:bg-warning-600",
      action: () => toast({ title: "Hisobot", description: "Yangi hisobot yaratildi" }),
    },
    {
      icon: "fas fa-cog",
      label: "Sozlamalar",
      color: "bg-purple-500 hover:bg-purple-600",
      action: () => toast({ title: "Sozlamalar", description: "Sozlamalar sahifasiga o'tildi" }),
    },
    {
      icon: "fas fa-question-circle",
      label: "Yordam",
      color: "bg-orange-500 hover:bg-orange-600",
      action: () => toast({ title: "Yordam", description: "Yordam markazi ochildi" }),
    },
  ];

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <CardTitle className="flex items-center">
          <i className="fas fa-bolt text-warning mr-2"></i>
          Tezkor amallar
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              onClick={action.action}
              className={`${action.color} text-white p-4 h-auto flex flex-col items-center space-y-2 card-hover stagger-animation`}
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`button-quick-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <i className={`${action.icon} text-2xl`}></i>
              <span className="text-sm font-medium text-center leading-tight">
                {action.label}
              </span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
