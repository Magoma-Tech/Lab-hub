import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import type{ LucideIcon } from "lucide-react";

interface InfoCardProps {
  title: string;
  icon: LucideIcon;
  items: string[];
}

const InfoCard = ({ title, icon: Icon, items }: InfoCardProps) => {
  return (
    <Card className="shadow-card h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg discipline-badge">
            <Icon className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg font-serif">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default InfoCard;
