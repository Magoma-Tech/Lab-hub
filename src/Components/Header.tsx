import { Link, useLocation } from "react-router-dom";
import { Microscope, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const disciplines = [
  { name: "Hematology", path: "/hematology" },
  { name: "Microbiology", path: "/microbiology" },
  { name: "Clinical Chemistry", path: "/clinical-chemistry" },
  { name: "Immunology", path: "/immunology" },
  { name: "Molecular Diagnostics", path: "/molecular-diagnostics" },
  { name: "Point of Care", path: "/point-of-care" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Microscope className="h-6 w-6 text-primary" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-serif font-bold text-foreground">Lab Professional Hub</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Clinical Laboratory Education</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {disciplines.map((discipline) => (
              <Link
                key={discipline.path}
                to={discipline.path}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                  location.pathname === discipline.path
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {discipline.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              {disciplines.map((discipline) => (
                <Link
                  key={discipline.path}
                  to={discipline.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                    location.pathname === discipline.path
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {discipline.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
