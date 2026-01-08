import type{ ReactNode } from "react";
import type{ LucideIcon } from "lucide-react";

interface ContentSectionProps {
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
}

const ContentSection = ({ title, icon: Icon, children }: ContentSectionProps) => {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        {Icon && (
          <div className="p-2 rounded-lg discipline-badge">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{title}</h2>
      </div>
      <div className="prose prose-slate max-w-none">
        {children}
      </div>
    </section>
  );
};

export default ContentSection;
