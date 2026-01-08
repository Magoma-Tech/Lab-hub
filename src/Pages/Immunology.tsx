import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { Shield, AlertTriangle, TrendingUp, TrendingDown, Target, Microscope, Activity, FlaskConical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { Badge } from "../Components/ui/badge";

const autoantibodyPanel = {
  title: "Autoantibody Panel",
  description: "Detection of autoantibodies associated with autoimmune diseases.",
  tests: [
    { name: "ANA (Antinuclear Antibody)", reference: "Negative (<1:40)", unit: "titer/pattern", significance: "SLE, Sjögren's, scleroderma, drug-induced lupus" },
    { name: "Anti-dsDNA", reference: "Negative", unit: "IU/mL", significance: "Specific for SLE, correlates with disease activity" },
    { name: "Anti-Smith (Sm)", reference: "Negative", unit: "", significance: "Highly specific for SLE (30% sensitivity)" },
    { name: "Anti-SSA/Ro", reference: "Negative", unit: "", significance: "Sjögren's syndrome, neonatal lupus, subacute cutaneous LE" },
    { name: "Anti-SSB/La", reference: "Negative", unit: "", significance: "Sjögren's syndrome (often with anti-SSA)" },
    { name: "Anti-RNP", reference: "Negative", unit: "", significance: "Mixed connective tissue disease, SLE" },
    { name: "Anti-Scl-70 (Anti-topoisomerase I)", reference: "Negative", unit: "", significance: "Diffuse systemic sclerosis" },
    { name: "Anti-centromere", reference: "Negative", unit: "", significance: "Limited scleroderma (CREST syndrome)" },
    { name: "Anti-Jo-1", reference: "Negative", unit: "", significance: "Polymyositis, dermatomyositis, antisynthetase syndrome" },
  ],
  clinicalUse: ["Autoimmune disease diagnosis", "Disease classification", "Prognosis assessment", "Treatment planning"]
};

const rheumatoidPanel = {
  title: "Rheumatoid Arthritis Panel",
  description: "Markers for diagnosis and prognosis of rheumatoid arthritis.",
  tests: [
    { name: "Rheumatoid Factor (RF)", reference: "<14", unit: "IU/mL", significance: "RA, Sjögren's, chronic infections" },
    { name: "Anti-CCP (Anti-Cyclic Citrullinated Peptide)", reference: "Negative (<20)", unit: "U/mL", significance: "Highly specific for RA, predicts erosive disease" },
    { name: "ESR (Erythrocyte Sedimentation Rate)", reference: "0-20 (M) / 0-30 (F)", unit: "mm/hr", significance: "Non-specific inflammation marker" },
    { name: "CRP (C-Reactive Protein)", reference: "<10", unit: "mg/L", significance: "Acute inflammation, disease activity" },
    { name: "High-Sensitivity CRP", reference: "<3.0", unit: "mg/L", significance: "Cardiovascular risk, chronic inflammation" },
  ],
  clinicalUse: ["RA diagnosis", "Prognosis (erosive vs non-erosive)", "Disease activity monitoring", "Cardiovascular risk"]
};

const allergyPanel = {
  title: "Allergy Testing Panel",
  description: "Assessment of IgE-mediated allergic responses to specific allergens.",
  tests: [
    { name: "Total IgE", reference: "<100 (adults)", unit: "IU/mL", significance: "Atopy, parasitic infection, allergic diseases" },
    { name: "Specific IgE (sIgE)", reference: "<0.35 (Class 0)", unit: "kU/L", significance: "Allergen-specific sensitization" },
    { name: "Food Allergen Panels", reference: "Negative per allergen", unit: "", significance: "Peanut, tree nut, milk, egg, wheat, soy, shellfish" },
    { name: "Inhalant Allergen Panels", reference: "Negative per allergen", unit: "", significance: "Dust mite, mold, pollen, pet dander" },
    { name: "Drug Allergy Testing", reference: "Negative", unit: "", significance: "Penicillin, other drug allergies" },
    { name: "Tryptase", reference: "<11.5", unit: "ng/mL", significance: "Mastocytosis, anaphylaxis evaluation" },
  ],
  clinicalUse: ["Allergic disease diagnosis", "Allergen avoidance guidance", "Immunotherapy planning", "Anaphylaxis workup"]
};

const immunoglobulinPanel = {
  title: "Immunoglobulin Panel",
  description: "Quantitation of immunoglobulin classes for immunodeficiency and gammopathy evaluation.",
  tests: [
    { name: "IgG", reference: "700-1600", unit: "mg/dL", significance: "Primary immune response, immunodeficiency" },
    { name: "IgA", reference: "70-400", unit: "mg/dL", significance: "Mucosal immunity, IgA deficiency, nephropathy" },
    { name: "IgM", reference: "40-230", unit: "mg/dL", significance: "Primary immune response, Waldenström's" },
    { name: "IgE", reference: "<100", unit: "IU/mL", significance: "Allergic diseases, parasitic infections" },
    { name: "IgG Subclasses (1-4)", reference: "Varies by subclass", unit: "mg/dL", significance: "Recurrent infections, specific deficiencies" },
    { name: "Free Light Chains (Kappa/Lambda)", reference: "K: 3.3-19.4 / L: 5.7-26.3", unit: "mg/L", significance: "Multiple myeloma, amyloidosis" },
  ],
  clinicalUse: ["Immunodeficiency", "Multiple myeloma", "MGUS monitoring", "Chronic infections"]
};

const infectiousSerologyPanel = {
  title: "Infectious Disease Serology",
  description: "Antibody-based detection of infectious diseases.",
  tests: [
    { name: "HIV 1/2 Ag/Ab Combo", reference: "Non-reactive", unit: "", significance: "HIV screening (4th generation)" },
    { name: "Hepatitis B Panel (HBsAg, Anti-HBs, Anti-HBc)", reference: "Per marker", unit: "", significance: "Acute/chronic HBV, immunity status" },
    { name: "Hepatitis C Antibody", reference: "Non-reactive", unit: "", significance: "HCV exposure, requires RNA confirmation" },
    { name: "Syphilis (RPR/VDRL, TP-PA)", reference: "Non-reactive", unit: "", significance: "Syphilis screening and confirmation" },
    { name: "Epstein-Barr Virus Panel", reference: "Per marker", unit: "", significance: "Acute vs past EBV infection" },
    { name: "CMV IgG/IgM", reference: "Per marker", unit: "", significance: "CMV infection, transplant donors/recipients" },
    { name: "Rubella IgG", reference: "Positive (immune)", unit: "", significance: "Immunity status, prenatal screening" },
  ],
  clinicalUse: ["Infectious disease diagnosis", "Prenatal screening", "Transplant evaluation", "Blood donor screening"]
};

const Immunology = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Immunology"
        subtitle="Laboratory Discipline"
        description="The evaluation of immune system function through detection of antibodies, antigens, complement components, and cellular immunity markers for diagnosis of autoimmune disorders, immunodeficiencies, allergies, and infectious diseases."
        colorClass="discipline-immunology"
      >
        <ContentSection title="Overview" icon={Shield}>
          <p className="text-muted-foreground mb-4">
            Clinical immunology encompasses the laboratory assessment of the immune system, including both 
            humoral (antibody-mediated) and cellular immunity. This discipline is essential for diagnosing 
            autoimmune diseases, primary and secondary immunodeficiencies, allergic conditions, and monitoring 
            immune responses to infections and transplants.
          </p>
          <p className="text-muted-foreground mb-4">
            Modern immunology laboratories utilize various methodologies including enzyme immunoassays (EIA/ELISA), 
            immunofluorescence, flow cytometry, nephelometry, and multiplex bead arrays. These technologies enable 
            detection of specific antibodies, quantitation of immunoglobulins, and detailed phenotyping of immune cells.
          </p>
        </ContentSection>

        <ContentSection title="Autoimmune Disease Testing" icon={Microscope}>
          <div className="space-y-8 not-prose">
            <TestPanel {...autoantibodyPanel} />
            <TestPanel {...rheumatoidPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Allergy & Immunoglobulin Testing" icon={Activity}>
          <div className="space-y-8 not-prose">
            <TestPanel {...allergyPanel} />
            <TestPanel {...immunoglobulinPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Infectious Disease Serology" icon={Shield}>
          <div className="space-y-8 not-prose">
            <TestPanel {...infectiousSerologyPanel} />
          </div>
        </ContentSection>

        <ContentSection title="ANA Patterns & Clinical Associations" icon={Target}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Homogeneous Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> dsDNA, histones</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• Systemic lupus erythematosus</li>
                  <li>• Drug-induced lupus</li>
                  <li>• Juvenile idiopathic arthritis</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Speckled Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> Sm, RNP, SSA, SSB</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• Mixed connective tissue disease</li>
                  <li>• Sjögren's syndrome</li>
                  <li>• SLE, Scleroderma</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Nucleolar Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> Nucleolar RNA, PM-Scl</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• Systemic sclerosis</li>
                  <li>• Polymyositis/scleroderma overlap</li>
                  <li>• Raynaud's phenomenon</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Centromere Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> CENP-A, B, C</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• Limited scleroderma (CREST)</li>
                  <li>• Primary biliary cholangitis</li>
                  <li>• Raynaud's phenomenon</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Cytoplasmic Pattern</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> Jo-1, ribosomal P, mitochondrial</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• Myositis (anti-Jo-1)</li>
                  <li>• Primary biliary cholangitis (AMA)</li>
                  <li>• SLE (anti-ribosomal P)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Nuclear Envelope</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-2"><strong>Target antigens:</strong> Lamins, nuclear pore</p>
                <p className="mb-2"><strong>Associated conditions:</strong></p>
                <ul className="space-y-1">
                  <li>• SLE</li>
                  <li>• Primary biliary cholangitis</li>
                  <li>• Autoimmune hepatitis</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Clinical Correlations" icon={FlaskConical}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Elevated Immunoglobulins"
              icon={TrendingUp}
              items={[
                "Polyclonal increase: Chronic infection, autoimmune disease, liver disease",
                "Monoclonal gammopathy: Multiple myeloma, MGUS, Waldenström's macroglobulinemia",
                "IgG elevation: Chronic infections, autoimmune diseases, liver cirrhosis",
                "IgA elevation: Mucosal infections, IgA nephropathy, celiac disease",
                "IgM elevation: Primary infection, Waldenström's, cold agglutinin disease",
                "IgE elevation: Allergic diseases, parasitic infections, hyperIgE syndrome"
              ]}
            />
            <InfoCard
              title="Decreased Immunoglobulins"
              icon={TrendingDown}
              items={[
                "Panhypogammaglobulinemia: CVID, X-linked agammaglobulinemia, lymphoma",
                "Selective IgA deficiency: Most common primary immunodeficiency (1:500)",
                "IgG subclass deficiency: Recurrent sinopulmonary infections",
                "Secondary causes: Nephrotic syndrome, protein-losing enteropathy, drugs",
                "Transient hypogammaglobulinemia: Infancy (physiologic nadir at 3-6 months)",
                "Drug-induced: Rituximab, other immunosuppressive therapies"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Complement System" icon={Shield}>
          <Card className="shadow-card not-prose mb-8">
            <CardHeader className="bg-muted/50 border-b">
              <CardTitle className="text-lg font-serif">Complement Testing & Interpretation</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge>Common Tests</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>C3:</strong> 90-180 mg/dL - Central component, consumed in activation</li>
                    <li><strong>C4:</strong> 10-40 mg/dL - Classical pathway, low in hereditary angioedema</li>
                    <li><strong>CH50:</strong> 22-40 U/mL - Functional total complement activity</li>
                    <li><strong>C1q, C2:</strong> Specific deficiencies associated with SLE</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge variant="secondary">Clinical Interpretation</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>Low C3 + Low C4:</strong> Active SLE, cryoglobulinemia, serum sickness</li>
                    <li><strong>Low C4 + Normal C3:</strong> Classical pathway activation, hereditary angioedema</li>
                    <li><strong>Low C3 + Normal C4:</strong> Alternative pathway activation, membranoproliferative GN</li>
                    <li><strong>Low CH50:</strong> Complement deficiency or consumption</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">Results Requiring Immediate Attention</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Positive Results:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• HIV 1/2 Ag/Ab confirmed positive</li>
                    <li>• HBsAg positive (new diagnosis)</li>
                    <li>• Hepatitis C antibody positive (new)</li>
                    <li>• Rapid plasma reagin (RPR) positive</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Abnormal Values:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Very high free light chain ratio (myeloma concern)</li>
                    <li>• Profound hypogammaglobulinemia</li>
                    <li>• Markedly elevated tryptase (anaphylaxis)</li>
                    <li>• Critical complement deficiency (CH50 = 0)</li>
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

export default Immunology;
