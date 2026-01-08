import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineCard from "../Components/DisciplineCard";
import { 
  Droplets, 
  Bug, 
  FlaskConical, 
  Shield, 
  Dna, 
  Activity,
  BookOpen,
  GraduationCap,
  Award
} from "lucide-react";
import { Button } from "../Components/ui/button";
import { Link } from "react-router-dom";

const disciplines = [
  {
    title: "Hematology",
    description: "Study of blood cells, coagulation, and hematologic disorders including anemias, leukemias, and clotting abnormalities.",
    icon: Droplets,
    path: "/hematology",
    colorClass: "discipline-hematology",
    testCount: 45
  },
  {
    title: "Microbiology",
    description: "Identification of pathogenic microorganisms including bacteria, viruses, fungi, and parasites for diagnosis of infectious diseases.",
    icon: Bug,
    path: "/microbiology",
    colorClass: "discipline-microbiology",
    testCount: 60
  },
  {
    title: "Clinical Chemistry",
    description: "Analysis of chemical components in blood and body fluids for metabolic, endocrine, and organ function assessment.",
    icon: FlaskConical,
    path: "/clinical-chemistry",
    colorClass: "discipline-chemistry",
    testCount: 80
  },
  {
    title: "Immunology",
    description: "Evaluation of immune system function, autoimmune disorders, allergies, and immunodeficiency conditions.",
    icon: Shield,
    path: "/immunology",
    colorClass: "discipline-immunology",
    testCount: 50
  },
  {
    title: "Molecular Diagnostics",
    description: "DNA and RNA-based testing for genetic disorders, infectious diseases, and personalized medicine applications.",
    icon: Dna,
    path: "/molecular-diagnostics",
    colorClass: "discipline-molecular",
    testCount: 35
  },
  {
    title: "Point of Care",
    description: "Rapid diagnostic testing performed at or near the site of patient care for immediate clinical decision-making.",
    icon: Activity,
    path: "/point-of-care",
    colorClass: "discipline-poc",
    testCount: 40
  }
];

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Content",
    description: "In-depth educational materials covering theory, methodology, and clinical applications."
  },
  {
    icon: GraduationCap,
    title: "Reference Ranges",
    description: "Complete reference intervals with age, sex, and population-specific considerations."
  },
  {
    icon: Award,
    title: "Clinical Correlations",
    description: "Real-world applications connecting laboratory results to patient care decisions."
  }
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <p className="text-sm font-medium uppercase tracking-wider opacity-80 mb-4">
              Clinical Laboratory Education
            </p>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              The Lab Professional Hub
            </h1>
            <p className="text-lg md:text-xl opacity-90 leading-relaxed mb-8">
              Your comprehensive resource for clinical laboratory education. Master the science 
              behind diagnostic testing with in-depth content, reference ranges, and clinical correlations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/hematology">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8">
                  Start Learning
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-6 rounded-2xl bg-card shadow-soft animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Explore Laboratory Disciplines
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dive into comprehensive educational content across all major areas of clinical laboratory science.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {disciplines.map((discipline, index) => (
              <div 
                key={discipline.path}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <DisciplineCard {...discipline} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Ready to Advance Your Knowledge?
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">
            Whether you're a student, new graduate, or experienced professional, 
            our resources help you stay current with laboratory science.
          </p>
          <Link to="/clinical-chemistry">
            <Button size="lg" className="bg-primary hover:bg-primary/90 font-semibold px-8">
              Explore Clinical Chemistry
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
