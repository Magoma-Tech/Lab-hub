import type{ ReactNode } from "react";
import { ArrowLeft, BookOpen, FlaskConical, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

interface DisciplineLayoutProps {
  title: string;
  subtitle: string;
  description: string;
  colorClass: string;
  children: ReactNode;
}

const DisciplineLayout = ({ title, subtitle, description, colorClass, children }: DisciplineLayoutProps) => {
  return (
    <div className={`min-h-screen ${colorClass}`}>
      {/* Hero Header */}
      <div className="discipline-header text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Link to="/">
            <Button variant="ghost" className="mb-6 text-white/80 hover:text-white hover:bg-white/10 -ml-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Hub
            </Button>
          </Link>
          
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider opacity-80 mb-2">{subtitle}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{title}</h1>
            <p className="text-lg opacity-90 leading-relaxed">{description}</p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <BookOpen className="h-4 w-4" />
              <span className="text-sm font-medium">Comprehensive Content</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <FlaskConical className="h-4 w-4" />
              <span className="text-sm font-medium">Test Panels</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <Stethoscope className="h-4 w-4" />
              <span className="text-sm font-medium">Clinical Correlations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        {children}
      </div>
    </div>
  );
};

export default DisciplineLayout;
