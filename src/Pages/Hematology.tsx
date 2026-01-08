import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { Droplets, AlertTriangle, TrendingUp, TrendingDown, Target, Microscope } from "lucide-react";
import { Card, CardContent, CardHeader,CardTitle } from "../Components/ui/card";

const cbcPanel = {
  title: "Complete Blood Count (CBC)",
  description: "Comprehensive evaluation of cellular blood components including red cells, white cells, and platelets.",
  tests: [
    { name: "WBC (White Blood Cells)", reference: "4.5-11.0", unit: "×10⁹/L", significance: "Infection, inflammation, leukemia" },
    { name: "RBC (Red Blood Cells)", reference: "4.5-5.5 (M) / 4.0-5.0 (F)", unit: "×10¹²/L", significance: "Anemia, polycythemia" },
    { name: "Hemoglobin", reference: "14-18 (M) / 12-16 (F)", unit: "g/dL", significance: "Oxygen-carrying capacity" },
    { name: "Hematocrit", reference: "40-54 (M) / 36-48 (F)", unit: "%", significance: "Red cell volume percentage" },
    { name: "MCV", reference: "80-100", unit: "fL", significance: "RBC size (microcytic/normocytic/macrocytic)" },
    { name: "MCH", reference: "27-33", unit: "pg", significance: "Hemoglobin content per RBC" },
    { name: "MCHC", reference: "32-36", unit: "g/dL", significance: "Hemoglobin concentration in RBCs" },
    { name: "RDW", reference: "11.5-14.5", unit: "%", significance: "RBC size variation (anisocytosis)" },
    { name: "Platelet Count", reference: "150-400", unit: "×10⁹/L", significance: "Bleeding risk, thrombosis" },
    { name: "MPV", reference: "7.5-11.5", unit: "fL", significance: "Platelet size, bone marrow function" },
  ],
  clinicalUse: ["Anemia evaluation", "Infection screening", "Bleeding disorders", "Pre-operative assessment", "Chemotherapy monitoring"]
};

const coagPanel = {
  title: "Coagulation Panel",
  description: "Assessment of blood clotting function and anticoagulant therapy monitoring.",
  tests: [
    { name: "PT (Prothrombin Time)", reference: "11-13.5", unit: "seconds", significance: "Extrinsic pathway, warfarin monitoring" },
    { name: "INR", reference: "0.9-1.1 (normal) / 2.0-3.0 (therapeutic)", unit: "ratio", significance: "Standardized warfarin monitoring" },
    { name: "aPTT", reference: "25-35", unit: "seconds", significance: "Intrinsic pathway, heparin monitoring" },
    { name: "Fibrinogen", reference: "200-400", unit: "mg/dL", significance: "Clot formation, DIC, liver function" },
    { name: "D-Dimer", reference: "<500", unit: "ng/mL FEU", significance: "Fibrinolysis, DVT/PE exclusion" },
    { name: "Thrombin Time", reference: "14-19", unit: "seconds", significance: "Fibrinogen function, heparin" },
  ],
  clinicalUse: ["Warfarin therapy", "Heparin monitoring", "DIC diagnosis", "Liver disease", "Bleeding evaluation"]
};

const differentialPanel = {
  title: "White Blood Cell Differential",
  description: "Classification and enumeration of different leukocyte populations.",
  tests: [
    { name: "Neutrophils", reference: "40-70", unit: "%", significance: "Bacterial infection, inflammation" },
    { name: "Lymphocytes", reference: "20-40", unit: "%", significance: "Viral infection, immune response" },
    { name: "Monocytes", reference: "2-8", unit: "%", significance: "Chronic infection, tissue repair" },
    { name: "Eosinophils", reference: "1-4", unit: "%", significance: "Allergies, parasitic infection" },
    { name: "Basophils", reference: "0.5-1", unit: "%", significance: "Allergic reactions, CML" },
    { name: "Bands (Immature Neutrophils)", reference: "0-5", unit: "%", significance: "Acute infection (left shift)" },
  ],
  clinicalUse: ["Infection type identification", "Leukemia classification", "Allergic response", "Immune status"]
};

const Hematology = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Hematology"
        subtitle="Laboratory Discipline"
        description="The study of blood and blood-forming tissues, encompassing the diagnosis and monitoring of anemias, bleeding disorders, leukemias, and other hematologic conditions."
        colorClass="discipline-hematology"
      >
        <ContentSection title="Overview" icon={Droplets}>
          <p className="text-muted-foreground mb-4">
            Hematology is a fundamental branch of clinical laboratory science that focuses on the study of blood, 
            blood-forming organs, and blood diseases. The hematology laboratory plays a crucial role in diagnosing 
            conditions ranging from common anemias to life-threatening malignancies.
          </p>
          <p className="text-muted-foreground mb-4">
            Modern hematology analyzers use advanced technologies including impedance counting, optical light scatter, 
            and fluorescent labeling to provide accurate cell counts and detailed cellular analysis. The field continues 
            to evolve with the integration of artificial intelligence for morphology review and digital imaging systems.
          </p>
        </ContentSection>

        <ContentSection title="Key Test Panels" icon={Microscope}>
          <div className="space-y-8 not-prose">
            <TestPanel {...cbcPanel} />
            <TestPanel {...coagPanel} />
            <TestPanel {...differentialPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Clinical Correlations" icon={Target}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Causes of Increased Values"
              icon={TrendingUp}
              items={[
                "Elevated WBC: Bacterial infection, leukemia, stress response, corticosteroid use",
                "High RBC/Hgb: Polycythemia vera, dehydration, chronic hypoxia, high altitude",
                "Thrombocytosis: Reactive (infection, inflammation), myeloproliferative disorders",
                "Elevated PT/INR: Warfarin therapy, vitamin K deficiency, liver disease",
                "High D-Dimer: DVT/PE, DIC, surgery, trauma, pregnancy"
              ]}
            />
            <InfoCard
              title="Causes of Decreased Values"
              icon={TrendingDown}
              items={[
                "Low WBC: Viral infection, bone marrow suppression, chemotherapy, aplastic anemia",
                "Anemia causes: Iron deficiency, B12/folate deficiency, chronic disease, hemolysis",
                "Thrombocytopenia: ITP, HIT, bone marrow failure, DIC, sepsis",
                "Low fibrinogen: DIC, liver failure, thrombolytic therapy",
                "Pancytopenia: Aplastic anemia, leukemia, bone marrow infiltration"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Morphology & Special Studies" icon={Microscope}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Red Cell Morphology</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Microcytes:</strong> Iron deficiency, thalassemia</p>
                <p><strong>Macrocytes:</strong> B12/folate deficiency, liver disease</p>
                <p><strong>Spherocytes:</strong> Hereditary spherocytosis, autoimmune hemolysis</p>
                <p><strong>Sickle cells:</strong> Sickle cell disease</p>
                <p><strong>Target cells:</strong> Thalassemia, liver disease</p>
                <p><strong>Schistocytes:</strong> MAHA, DIC, TTP/HUS</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">White Cell Abnormalities</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Left shift:</strong> Bacterial infection, sepsis</p>
                <p><strong>Toxic granulation:</strong> Severe infection</p>
                <p><strong>Döhle bodies:</strong> Infection, burns, pregnancy</p>
                <p><strong>Auer rods:</strong> AML, APL</p>
                <p><strong>Atypical lymphocytes:</strong> EBV, CMV infection</p>
                <p><strong>Blast cells:</strong> Acute leukemia</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Special Testing</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Reticulocyte count:</strong> Bone marrow response</p>
                <p><strong>Iron studies:</strong> Iron status assessment</p>
                <p><strong>Hemoglobin electrophoresis:</strong> Hemoglobinopathies</p>
                <p><strong>Flow cytometry:</strong> Leukemia/lymphoma phenotyping</p>
                <p><strong>Bone marrow biopsy:</strong> Hematologic malignancies</p>
                <p><strong>Mixing studies:</strong> Factor deficiency vs. inhibitor</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">Panic Values Requiring Immediate Notification</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Cellular Components:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• WBC &lt;2.0 or &gt;30.0 ×10⁹/L</li>
                    <li>• Hemoglobin &lt;7.0 or &gt;20.0 g/dL</li>
                    <li>• Platelets &lt;50 or &gt;1000 ×10⁹/L</li>
                    <li>• Presence of blast cells</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Coagulation:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• PT &gt;30 seconds / INR &gt;5.0</li>
                    <li>• aPTT &gt;100 seconds</li>
                    <li>• Fibrinogen &lt;100 mg/dL</li>
                    <li>• D-Dimer significantly elevated with symptoms</li>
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

export default Hematology;
