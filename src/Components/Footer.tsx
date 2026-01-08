import { Link } from "react-router-dom";
import { Microscope, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary/20">
                <Microscope className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold">Lab Professional Hub</h3>
                <p className="text-sm opacity-70">Clinical Laboratory Education</p>
              </div>
            </Link>
            <p className="text-sm opacity-70 max-w-md">
              Your comprehensive resource for clinical laboratory education. Explore in-depth content 
              on hematology, microbiology, clinical chemistry, immunology, molecular diagnostics, 
              and point-of-care testing.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Disciplines</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/hematology" className="hover:opacity-100 transition-opacity">Hematology</Link></li>
              <li><Link to="/microbiology" className="hover:opacity-100 transition-opacity">Microbiology</Link></li>
              <li><Link to="/clinical-chemistry" className="hover:opacity-100 transition-opacity">Clinical Chemistry</Link></li>
              <li><Link to="/immunology" className="hover:opacity-100 transition-opacity">Immunology</Link></li>
              <li><Link to="/molecular-diagnostics" className="hover:opacity-100 transition-opacity">Molecular Diagnostics</Link></li>
              <li><Link to="/point-of-care" className="hover:opacity-100 transition-opacity">Point of Care</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><span className="hover:opacity-100 transition-opacity cursor-pointer">Reference Ranges</span></li>
              <li><span className="hover:opacity-100 transition-opacity cursor-pointer">Test Panels</span></li>
              <li><span className="hover:opacity-100 transition-opacity cursor-pointer">Clinical Correlations</span></li>
              <li><span className="hover:opacity-100 transition-opacity cursor-pointer">Study Guides</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-70">
            © {new Date().getFullYear()} Lab Professional Hub. For educational purposes only.
          </p>
          <p className="text-sm opacity-70 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-hematology" /> for lab professionals
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
