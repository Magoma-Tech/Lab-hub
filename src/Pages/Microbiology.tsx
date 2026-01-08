import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { Bug, AlertTriangle, Microscope, FlaskConical, Target, Pill } from "lucide-react";
import { Card,CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { Badge } from "../Components/ui/badge";

const bacterialCultures = {
  title: "Bacterial Culture & Identification",
  description: "Isolation and identification of pathogenic bacteria from clinical specimens.",
  tests: [
    { name: "Blood Culture", reference: "No growth at 5 days", unit: "", significance: "Sepsis, bacteremia, endocarditis" },
    { name: "Urine Culture", reference: "<10,000 CFU/mL (normal)", unit: "", significance: "UTI diagnosis, colony count >100,000 significant" },
    { name: "Wound Culture", reference: "Normal flora / No pathogen", unit: "", significance: "Wound infection, abscess, cellulitis" },
    { name: "Sputum Culture", reference: "Normal respiratory flora", unit: "", significance: "Pneumonia, bronchitis, TB screening" },
    { name: "Stool Culture", reference: "Normal enteric flora", unit: "", significance: "Bacterial gastroenteritis, foodborne illness" },
    { name: "CSF Culture", reference: "No growth (sterile)", unit: "", significance: "Meningitis, CNS infection" },
    { name: "Throat Culture", reference: "Normal throat flora", unit: "", significance: "Strep pharyngitis, diphtheria" },
  ],
  clinicalUse: ["Infection diagnosis", "Antimicrobial selection", "Epidemiological tracking", "Outbreak investigation"]
};

const susceptibilityPanel = {
  title: "Antimicrobial Susceptibility Testing (AST)",
  description: "Determination of antibiotic effectiveness against isolated pathogens.",
  tests: [
    { name: "MIC (Minimum Inhibitory Concentration)", reference: "Varies by organism/drug", unit: "μg/mL", significance: "Lowest concentration inhibiting growth" },
    { name: "Disk Diffusion (Kirby-Bauer)", reference: "Zone diameter interpretation", unit: "mm", significance: "S/I/R categorization" },
    { name: "E-test", reference: "Gradient MIC determination", unit: "μg/mL", significance: "Precise MIC for specific antibiotics" },
    { name: "ESBL Detection", reference: "Negative", unit: "", significance: "Extended-spectrum beta-lactamase producing organisms" },
    { name: "MRSA Screen", reference: "Negative", unit: "", significance: "Methicillin-resistant S. aureus" },
    { name: "VRE Screen", reference: "Negative", unit: "", significance: "Vancomycin-resistant enterococci" },
  ],
  clinicalUse: ["Antibiotic selection", "Resistance monitoring", "Infection control", "Antimicrobial stewardship"]
};

const parasitologyPanel = {
  title: "Parasitology",
  description: "Detection and identification of parasitic organisms in clinical specimens.",
  tests: [
    { name: "Ova & Parasites (O&P)", reference: "No ova or parasites seen", unit: "", significance: "Intestinal parasites, giardiasis, amebiasis" },
    { name: "Malaria Smear", reference: "No parasites identified", unit: "", significance: "Plasmodium species identification" },
    { name: "Pinworm Prep (Scotch tape)", reference: "Negative", unit: "", significance: "Enterobius vermicularis detection" },
    { name: "Cryptosporidium/Giardia Antigen", reference: "Negative", unit: "", significance: "Rapid parasite detection" },
    { name: "Trichomonas vaginalis", reference: "Negative", unit: "", significance: "STI screening, wet mount or NAAT" },
  ],
  clinicalUse: ["Travel-related illness", "Immunocompromised patients", "Chronic diarrhea workup", "STI screening"]
};

const Microbiology = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Microbiology"
        subtitle="Laboratory Discipline"
        description="The identification and characterization of pathogenic microorganisms including bacteria, viruses, fungi, and parasites for the diagnosis and management of infectious diseases."
        colorClass="discipline-microbiology"
      >
        <ContentSection title="Overview" icon={Bug}>
          <p className="text-muted-foreground mb-4">
            Clinical microbiology is essential for diagnosing infectious diseases and guiding antimicrobial therapy. 
            The discipline encompasses bacteriology, virology, mycology, and parasitology, utilizing both traditional 
            culture methods and modern molecular techniques.
          </p>
          <p className="text-muted-foreground mb-4">
            Rapid identification systems, automated blood culture instruments, and molecular diagnostics have 
            revolutionized the field, enabling faster pathogen identification and improved patient outcomes. 
            Antimicrobial stewardship programs rely heavily on accurate susceptibility testing to optimize therapy.
          </p>
        </ContentSection>

        <ContentSection title="Key Test Panels" icon={FlaskConical}>
          <div className="space-y-8 not-prose">
            <TestPanel {...bacterialCultures} />
            <TestPanel {...susceptibilityPanel} />
            <TestPanel {...parasitologyPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Common Pathogens & Clinical Significance" icon={Target}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Gram-Positive Bacteria</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>S. aureus:</strong> Skin/soft tissue, bacteremia, endocarditis</p>
                <p><strong>S. pneumoniae:</strong> Pneumonia, meningitis, otitis media</p>
                <p><strong>S. pyogenes (GAS):</strong> Pharyngitis, cellulitis, necrotizing fasciitis</p>
                <p><strong>Enterococcus:</strong> UTI, endocarditis, intra-abdominal infection</p>
                <p><strong>C. difficile:</strong> Antibiotic-associated diarrhea, pseudomembranous colitis</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Gram-Negative Bacteria</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>E. coli:</strong> UTI, bacteremia, gastroenteritis (STEC)</p>
                <p><strong>Klebsiella:</strong> Pneumonia, UTI, bloodstream infection</p>
                <p><strong>Pseudomonas:</strong> Hospital-acquired pneumonia, CF exacerbation</p>
                <p><strong>Salmonella:</strong> Gastroenteritis, typhoid fever, bacteremia</p>
                <p><strong>N. gonorrhoeae:</strong> Gonorrhea, pelvic inflammatory disease</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Fungi & Mycobacteria</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Candida species:</strong> Thrush, candidemia, invasive candidiasis</p>
                <p><strong>Aspergillus:</strong> Invasive aspergillosis, allergic bronchopulmonary</p>
                <p><strong>Cryptococcus:</strong> Meningitis (HIV/AIDS patients)</p>
                <p><strong>M. tuberculosis:</strong> Pulmonary/extrapulmonary TB</p>
                <p><strong>Non-tuberculous mycobacteria:</strong> Lung disease, disseminated infection</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Specimen Collection & Processing" icon={Microscope}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Collection Best Practices"
              icon={FlaskConical}
              items={[
                "Collect specimens before antibiotic administration when possible",
                "Use appropriate sterile containers and transport media",
                "Label specimens with patient ID, source, date/time, and collector",
                "Blood cultures: 2-3 sets from different venipuncture sites",
                "Maintain proper temperature during transport (room temp vs. refrigerated)",
                "Communicate special requests (anaerobic culture, fungal culture)"
              ]}
            />
            <InfoCard
              title="Rejection Criteria"
              icon={AlertTriangle}
              items={[
                "Unlabeled or mislabeled specimens",
                "Specimens in inappropriate containers",
                "Specimens with prolonged transport time",
                "Contaminated specimens (e.g., saliva instead of sputum)",
                "Duplicate specimens without clinical justification",
                "Specimens for inappropriate tests (e.g., anaerobic culture of urine)"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Antimicrobial Resistance" icon={Pill}>
          <Card className="shadow-card not-prose mb-8">
            <CardHeader className="bg-muted/50 border-b">
              <CardTitle className="text-lg font-serif">Critical Resistance Patterns to Monitor</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge className="bg-destructive">High Priority</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>MRSA:</strong> Methicillin-resistant Staphylococcus aureus - healthcare and community settings</li>
                    <li><strong>VRE:</strong> Vancomycin-resistant Enterococcus - hospital-acquired infections</li>
                    <li><strong>CRE:</strong> Carbapenem-resistant Enterobacteriaceae - limited treatment options</li>
                    <li><strong>ESBL:</strong> Extended-spectrum beta-lactamase producers - resistant to most cephalosporins</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge variant="secondary">Emerging Concerns</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>MDR-TB:</strong> Multi-drug resistant tuberculosis - requires extended therapy</li>
                    <li><strong>MDR P. aeruginosa:</strong> Limited antibiotic options for serious infections</li>
                    <li><strong>Candida auris:</strong> Emerging multi-drug resistant fungal pathogen</li>
                    <li><strong>mcr-1 gene:</strong> Plasmid-mediated colistin resistance</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">Results Requiring Immediate Notification</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Positive Cultures:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Blood culture positive (any organism)</li>
                    <li>• CSF culture positive</li>
                    <li>• Normally sterile site positive</li>
                    <li>• N. meningitidis from any site</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Public Health Reportable:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Mycobacterium tuberculosis</li>
                    <li>• Salmonella typhi</li>
                    <li>• Shigella species</li>
                    <li>• Vibrio cholerae</li>
                    <li>• Highly resistant organisms (CRE, C. auris)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>
      </DisciplineLayout>

      <Footer />
    </div>
  );
};

export default Microbiology;
