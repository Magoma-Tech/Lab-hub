import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { Activity, AlertTriangle, Target, Microscope, FlaskConical, Clock, CheckCircle, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { Badge } from "../Components/ui/badge";

const glucoseTestingPanel = {
  title: "Point-of-Care Glucose Testing",
  description: "Rapid blood glucose monitoring for diabetes management and acute care.",
  tests: [
    { name: "Capillary Blood Glucose", reference: "70-100 (fasting)", unit: "mg/dL", significance: "Diabetes management, hypoglycemia detection" },
    { name: "Continuous Glucose Monitoring (CGM)", reference: "Time in range 70-180", unit: "mg/dL", significance: "Interstitial glucose trends, real-time monitoring" },
    { name: "Flash Glucose Monitoring", reference: "70-180 target range", unit: "mg/dL", significance: "On-demand glucose readings, 14-day sensor" },
    { name: "Ketone Testing (Blood)", reference: "<0.6 mmol/L", unit: "mmol/L", significance: "DKA screening, ketone monitoring" },
    { name: "Urine Glucose", reference: "Negative", unit: "", significance: "Screening only, less sensitive than blood" },
  ],
  clinicalUse: ["ICU glucose management", "ED hypoglycemia workup", "Inpatient diabetes care", "Home self-monitoring"]
};

const cardiacPOCPanel = {
  title: "Cardiac Point-of-Care Testing",
  description: "Rapid cardiac biomarker assessment for chest pain evaluation.",
  tests: [
    { name: "Troponin I/T (POC)", reference: "Negative (<99th percentile)", unit: "ng/mL", significance: "Rapid MI rule-out, risk stratification" },
    { name: "BNP/NT-proBNP (POC)", reference: "BNP <100, NT-proBNP varies", unit: "pg/mL", significance: "Heart failure evaluation" },
    { name: "D-Dimer (POC)", reference: "<500 (age-adjusted)", unit: "ng/mL FEU", significance: "VTE exclusion" },
    { name: "INR (POC)", reference: "0.9-1.1 (normal), 2-3 (therapeutic)", unit: "ratio", significance: "Anticoagulation monitoring" },
    { name: "PT/INR Monitoring Devices", reference: "Target INR per indication", unit: "", significance: "Warfarin self-testing" },
  ],
  clinicalUse: ["Chest pain protocols", "Heart failure clinic", "Anticoagulation clinic", "Pre-procedure assessment"]
};

const infectiousPOCPanel = {
  title: "Infectious Disease POC Testing",
  description: "Rapid detection of common infectious pathogens at the point of care.",
  tests: [
    { name: "Rapid Strep A", reference: "Negative", unit: "", significance: "GAS pharyngitis, immediate treatment decision" },
    { name: "Influenza A/B Rapid", reference: "Negative", unit: "", significance: "Seasonal flu diagnosis, antiviral consideration" },
    { name: "COVID-19 Rapid Antigen", reference: "Negative", unit: "", significance: "Active SARS-CoV-2 infection screening" },
    { name: "RSV Rapid", reference: "Negative", unit: "", significance: "Respiratory syncytial virus, pediatric bronchiolitis" },
    { name: "HIV Rapid Antibody", reference: "Non-reactive", unit: "", significance: "HIV screening, requires confirmation" },
    { name: "Malaria Rapid Test", reference: "Negative", unit: "", significance: "P. falciparum and pan-malaria antigen" },
    { name: "Mononucleosis Rapid", reference: "Negative", unit: "", significance: "Heterophile antibodies (EBV)" },
  ],
  clinicalUse: ["ED triage", "Urgent care clinics", "Outbreak screening", "Travel medicine"]
};

const urinalysisPanel = {
  title: "Urinalysis POC Testing",
  description: "Rapid urine analysis using dipstick and automated readers.",
  tests: [
    { name: "Urine Dipstick", reference: "Negative (most parameters)", unit: "", significance: "UTI screening, kidney function, diabetes" },
    { name: "pH", reference: "5.0-8.0", unit: "", significance: "Acid-base status, stone risk" },
    { name: "Specific Gravity", reference: "1.005-1.030", unit: "", significance: "Hydration status, concentrating ability" },
    { name: "Glucose", reference: "Negative", unit: "", significance: "Diabetes mellitus" },
    { name: "Protein", reference: "Negative to trace", unit: "", significance: "Kidney disease, preeclampsia" },
    { name: "Blood/Hemoglobin", reference: "Negative", unit: "", significance: "Hematuria, hemoglobinuria, myoglobinuria" },
    { name: "Leukocyte Esterase", reference: "Negative", unit: "", significance: "UTI indicator" },
    { name: "Nitrite", reference: "Negative", unit: "", significance: "Gram-negative bacteriuria" },
    { name: "Urine Pregnancy (hCG)", reference: "Negative", unit: "", significance: "Pregnancy detection" },
  ],
  clinicalUse: ["UTI diagnosis", "Pregnancy testing", "Pre-operative screening", "Kidney stone evaluation"]
};

const bloodGasPanel = {
  title: "Blood Gas & Critical Care POC",
  description: "Rapid blood gas analysis and critical care parameters.",
  tests: [
    { name: "pH", reference: "7.35-7.45", unit: "", significance: "Acid-base status" },
    { name: "pCO2", reference: "35-45", unit: "mmHg", significance: "Respiratory acidosis/alkalosis" },
    { name: "pO2", reference: "80-100", unit: "mmHg", significance: "Oxygenation status" },
    { name: "HCO3 (calculated)", reference: "22-26", unit: "mEq/L", significance: "Metabolic acid-base" },
    { name: "Base Excess", reference: "-2 to +2", unit: "mEq/L", significance: "Metabolic component" },
    { name: "Lactate", reference: "<2.0", unit: "mmol/L", significance: "Tissue hypoperfusion, sepsis" },
    { name: "Ionized Calcium", reference: "1.15-1.30", unit: "mmol/L", significance: "Hypocalcemia, transfusion" },
    { name: "Hemoglobin/Hematocrit", reference: "Per patient baseline", unit: "g/dL / %", significance: "Acute blood loss, transfusion trigger" },
    { name: "Co-oximetry (O2 sat, COHb, MetHb)", reference: "O2Sat >95%, COHb <3%, MetHb <2%", unit: "%", significance: "CO poisoning, methemoglobinemia" },
  ],
  clinicalUse: ["ICU management", "OR monitoring", "ED resuscitation", "Respiratory therapy"]
};

const PointOfCare = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Point of Care Testing"
        subtitle="Laboratory Discipline"
        description="Diagnostic testing performed at or near the site of patient care, enabling rapid results for immediate clinical decision-making in emergency, critical care, and ambulatory settings."
        colorClass="discipline-poc"
      >
        <ContentSection title="Overview" icon={Activity}>
          <p className="text-muted-foreground mb-4">
            Point-of-Care Testing (POCT), also known as bedside testing or near-patient testing, brings 
            laboratory diagnostics directly to the patient location. This approach minimizes turnaround 
            time from sample collection to result, enabling faster clinical decisions and improved patient outcomes.
          </p>
          <p className="text-muted-foreground mb-4">
            POCT encompasses a wide range of tests from simple dipsticks to sophisticated analyzers. 
            While offering speed and convenience, POCT requires careful quality management, operator training, 
            and integration with laboratory information systems to ensure accurate, reliable results.
          </p>
        </ContentSection>

        <ContentSection title="Advantages & Considerations" icon={Clock}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-serif">Rapid Results</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>Results typically available in minutes rather than hours, enabling immediate treatment decisions and improved patient flow.</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-serif">Patient Convenience</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>Testing at bedside reduces patient transport, enables testing during clinic visits, and supports home self-monitoring programs.</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg font-serif">Clinical Impact</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>Faster triage decisions, reduced length of stay, improved glucose management, and real-time therapeutic monitoring.</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-poc" />
                  <CardTitle className="text-lg font-serif">Quality Challenges</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>Requires operator training, quality control, proficiency testing, and oversight to ensure comparable accuracy to laboratory testing.</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Glucose & Metabolic Testing" icon={Activity}>
          <div className="space-y-8 not-prose">
            <TestPanel {...glucoseTestingPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Cardiac & Coagulation POC" icon={Target}>
          <div className="space-y-8 not-prose">
            <TestPanel {...cardiacPOCPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Blood Gas & Critical Care" icon={FlaskConical}>
          <div className="space-y-8 not-prose">
            <TestPanel {...bloodGasPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Infectious Disease POC" icon={Microscope}>
          <div className="space-y-8 not-prose">
            <TestPanel {...infectiousPOCPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Urinalysis & Screening" icon={FlaskConical}>
          <div className="space-y-8 not-prose">
            <TestPanel {...urinalysisPanel} />
          </div>
        </ContentSection>

        <ContentSection title="POCT Applications by Setting" icon={Target}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Emergency Department</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Cardiac markers:</strong> Chest pain protocols, MI rule-out</p>
                <p><strong>Blood gas:</strong> Respiratory distress, DKA, sepsis</p>
                <p><strong>Lactate:</strong> Sepsis screening, shock assessment</p>
                <p><strong>D-dimer:</strong> VTE exclusion with clinical scoring</p>
                <p><strong>Pregnancy testing:</strong> Trauma, imaging decisions</p>
                <p><strong>Glucose:</strong> Altered mental status workup</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Intensive Care Unit</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Blood gases:</strong> Ventilator management, oxygenation</p>
                <p><strong>Glucose:</strong> Intensive glucose control protocols</p>
                <p><strong>Electrolytes:</strong> Rapid K+, iCa, Na+ monitoring</p>
                <p><strong>Hemoglobin:</strong> Transfusion decisions</p>
                <p><strong>Lactate:</strong> Perfusion monitoring</p>
                <p><strong>ACT:</strong> Cardiac surgery, ECMO</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Operating Room</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Blood gases:</strong> Intraoperative monitoring</p>
                <p><strong>Hemoglobin:</strong> Blood loss assessment</p>
                <p><strong>ACT:</strong> Heparin monitoring (cardiac surgery)</p>
                <p><strong>TEG/ROTEM:</strong> Viscoelastic hemostasis testing</p>
                <p><strong>Glucose:</strong> Diabetic patients</p>
                <p><strong>Electrolytes:</strong> Fluid management</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Ambulatory Clinics</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>HbA1c:</strong> Diabetes management visits</p>
                <p><strong>INR:</strong> Anticoagulation clinics</p>
                <p><strong>Rapid strep:</strong> Pediatrics, urgent care</p>
                <p><strong>Flu/COVID:</strong> Respiratory illness triage</p>
                <p><strong>Urinalysis:</strong> UTI, prenatal care</p>
                <p><strong>Lipid panels:</strong> Cardiovascular risk</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Home & Self-Testing</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Glucose meters:</strong> Diabetes self-management</p>
                <p><strong>CGM devices:</strong> Continuous monitoring</p>
                <p><strong>INR monitors:</strong> Warfarin self-testing</p>
                <p><strong>Pregnancy tests:</strong> hCG detection</p>
                <p><strong>Ovulation tests:</strong> Fertility planning</p>
                <p><strong>COVID rapid tests:</strong> Antigen screening</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Resource-Limited Settings</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Malaria RDTs:</strong> Endemic area diagnosis</p>
                <p><strong>HIV rapid tests:</strong> Screening programs</p>
                <p><strong>Hemoglobin:</strong> Anemia screening</p>
                <p><strong>Glucose:</strong> Diabetes detection</p>
                <p><strong>Syphilis RPR:</strong> Prenatal screening</p>
                <p><strong>Urine dipsticks:</strong> Basic screening</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Quality Management" icon={Microscope}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Quality Assurance Requirements"
              icon={CheckCircle}
              items={[
                "Operator training and competency assessment (initial and ongoing)",
                "Daily quality control (QC) with documented review and corrective action",
                "Proficiency testing (PT) participation per regulatory requirements",
                "Device maintenance, calibration, and temperature monitoring",
                "Procedure documentation and periodic review",
                "Result documentation and LIS connectivity where possible"
              ]}
            />
            <InfoCard
              title="Common Errors & Limitations"
              icon={AlertTriangle}
              items={[
                "Sample quality: Hemolysis, lipemia, incorrect sample type",
                "Operator errors: Insufficient sample, timing errors, technique issues",
                "Environmental factors: Temperature, humidity, altitude effects",
                "Interferences: Medications (acetaminophen, vitamin C on glucose)",
                "Patient factors: Hematocrit extremes affect glucose meters",
                "Analytical limitations: Generally less precise than laboratory analyzers"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Regulatory Considerations" icon={FlaskConical}>
          <Card className="shadow-card not-prose mb-8">
            <CardHeader className="bg-muted/50 border-b">
              <CardTitle className="text-lg font-serif">POCT Regulatory Framework</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge>CLIA Categories</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>Waived Tests:</strong> Simple, FDA-approved for home use or meeting waived criteria. Minimal regulatory oversight but QC still recommended.</li>
                    <li><strong>Moderate Complexity:</strong> More rigorous requirements including documented training, QC, PT, and procedure manuals.</li>
                    <li><strong>High Complexity:</strong> Full laboratory regulations apply, typically performed in the central laboratory.</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge variant="secondary">Best Practices</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>POCT Coordinator:</strong> Designated oversight for POCT program management</li>
                    <li><strong>Medical Director:</strong> Physician oversight of POCT activities</li>
                    <li><strong>Connectivity:</strong> Interface with LIS/EMR for result documentation</li>
                    <li><strong>Correlation:</strong> Regular comparison with central laboratory results</li>
                    <li><strong>Inventory management:</strong> Reagent expiration, lot tracking</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">POC Critical Values Requiring Immediate Action</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Blood Gas/Metabolic:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• pH &lt;7.20 or &gt;7.60</li>
                    <li>• pO2 &lt;40 mmHg</li>
                    <li>• pCO2 &gt;70 mmHg</li>
                    <li>• Lactate &gt;4 mmol/L</li>
                    <li>• Glucose &lt;50 or &gt;500 mg/dL</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Electrolytes:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Potassium &lt;2.5 or &gt;6.5 mEq/L</li>
                    <li>• Ionized calcium &lt;0.8 or &gt;1.6 mmol/L</li>
                    <li>• Sodium &lt;120 or &gt;160 mEq/L</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Other:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Hemoglobin &lt;7 g/dL</li>
                    <li>• INR &gt;5.0 or &lt;1.5 with procedure</li>
                    <li>• Positive troponin with symptoms</li>
                    <li>• COHb &gt;20% or MetHb &gt;20%</li>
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

export default PointOfCare;
