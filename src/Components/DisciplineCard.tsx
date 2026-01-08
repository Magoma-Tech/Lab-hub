import { Link } from "react-router-dom";
import type{ LucideIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface DisciplineCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  colorClass: string;
  testCount: number;
}

const DisciplineCard = ({ title, description, icon: Icon, path, colorClass, testCount }: DisciplineCardProps) => {
  return (
    <Link to={path} className="group">
      <Card className={`h-full overflow-hidden transition-all duration-300 hover:shadow-hover hover:-translate-y-1 ${colorClass}`}>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl discipline-badge shrink-0">
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-serif font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {description}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                  {testCount}+ tests covered
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default DisciplineCard;
