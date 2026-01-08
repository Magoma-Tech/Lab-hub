import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { FlaskConical, AlertTriangle, TrendingUp, TrendingDown, Target, Activity, Heart, Droplets } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";

const bmpPanel = {
  title: "Basic Metabolic Panel (BMP)",
  description: "Essential chemistry tests for metabolic and kidney function assessment.",
  tests: [
    { name: "Glucose", reference: "70-100 (fasting)", unit: "mg/dL", significance: "Diabetes screening, hypoglycemia" },
    { name: "BUN (Blood Urea Nitrogen)", reference: "7-20", unit: "mg/dL", significance: "Kidney function, dehydration, protein intake" },
    { name: "Creatinine", reference: "0.7-1.3 (M) / 0.6-1.1 (F)", unit: "mg/dL", significance: "Kidney function, GFR calculation" },
    { name: "Sodium", reference: "136-145", unit: "mEq/L", significance: "Fluid balance, SIADH, diabetes insipidus" },
    { name: "Potassium", reference: "3.5-5.0", unit: "mEq/L", significance: "Cardiac arrhythmias, kidney disease" },
    { name: "Chloride", reference: "98-106", unit: "mEq/L", significance: "Acid-base balance, dehydration" },
    { name: "CO2 (Bicarbonate)", reference: "22-29", unit: "mEq/L", significance: "Acid-base status, metabolic acidosis/alkalosis" },
    { name: "Calcium", reference: "8.5-10.5", unit: "mg/dL", significance: "Bone health, parathyroid function, malignancy" },
  ],
  clinicalUse: ["Emergency assessment", "Preoperative screening", "Medication monitoring", "Chronic disease management"]
};

const cmpPanel = {
  title: "Comprehensive Metabolic Panel (CMP)",
  description: "Extended panel including liver function tests for complete metabolic assessment.",
  tests: [
    { name: "Albumin", reference: "3.5-5.0", unit: "g/dL", significance: "Nutritional status, liver synthetic function" },
    { name: "Total Protein", reference: "6.0-8.3", unit: "g/dL", significance: "Nutritional status, chronic disease" },
    { name: "Total Bilirubin", reference: "0.1-1.2", unit: "mg/dL", significance: "Liver function, hemolysis, bile duct obstruction" },
    { name: "Direct Bilirubin", reference: "0.0-0.3", unit: "mg/dL", significance: "Conjugated bilirubin, cholestasis" },
    { name: "ALP (Alkaline Phosphatase)", reference: "44-147", unit: "U/L", significance: "Liver/bone disease, cholestasis" },
    { name: "AST (SGOT)", reference: "10-40", unit: "U/L", significance: "Liver damage, myocardial infarction, muscle injury" },
    { name: "ALT (SGPT)", reference: "7-56", unit: "U/L", significance: "Liver-specific damage, hepatitis" },
    { name: "GGT", reference: "9-48", unit: "U/L", significance: "Cholestasis, alcohol use, enzyme induction" },
  ],
  clinicalUse: ["Liver disease workup", "Medication hepatotoxicity", "Nutritional assessment", "Jaundice evaluation"]
};

const lipidPanel = {
  title: "Lipid Panel",
  description: "Cardiovascular risk assessment through measurement of blood lipids.",
  tests: [
    { name: "Total Cholesterol", reference: "<200 (desirable)", unit: "mg/dL", significance: "Cardiovascular risk assessment" },
    { name: "LDL Cholesterol", reference: "<100 (optimal)", unit: "mg/dL", significance: "Primary atherogenic lipoprotein" },
    { name: "HDL Cholesterol", reference: ">40 (M) / >50 (F)", unit: "mg/dL", significance: "Protective, 'good' cholesterol" },
    { name: "Triglycerides", reference: "<150 (normal)", unit: "mg/dL", significance: "Metabolic syndrome, pancreatitis risk" },
    { name: "VLDL Cholesterol", reference: "5-40", unit: "mg/dL", significance: "Calculated from triglycerides" },
    { name: "Non-HDL Cholesterol", reference: "<130", unit: "mg/dL", significance: "Total atherogenic cholesterol" },
  ],
  clinicalUse: ["Cardiovascular risk", "Statin therapy monitoring", "Metabolic syndrome", "Familial hyperlipidemia"]
};

const cardiacPanel = {
  title: "Cardiac Biomarkers",
  description: "Markers for myocardial injury, heart failure, and cardiac risk assessment.",
  tests: [
    { name: "Troponin I / Troponin T", reference: "<0.04 (varies by assay)", unit: "ng/mL", significance: "Myocardial infarction, cardiac injury" },
    { name: "High-sensitivity Troponin", reference: "<14-19 (sex-specific)", unit: "ng/L", significance: "Early MI detection, risk stratification" },
    { name: "BNP", reference: "<100", unit: "pg/mL", significance: "Heart failure diagnosis and prognosis" },
    { name: "NT-proBNP", reference: "<125 (age-dependent)", unit: "pg/mL", significance: "Heart failure, longer half-life than BNP" },
    { name: "CK-MB", reference: "<5", unit: "ng/mL", significance: "Myocardial infarction (less specific than troponin)" },
    { name: "Myoglobin", reference: "<90", unit: "ng/mL", significance: "Early marker of muscle damage" },
  ],
  clinicalUse: ["Acute coronary syndrome", "Heart failure assessment", "Chest pain evaluation", "Risk stratification"]
};

const thyroidPanel = {
  title: "Thyroid Function Panel",
  description: "Assessment of thyroid gland function and hormone levels.",
  tests: [
    { name: "TSH", reference: "0.4-4.0", unit: "mIU/L", significance: "Primary screening for thyroid dysfunction" },
    { name: "Free T4 (FT4)", reference: "0.8-1.8", unit: "ng/dL", significance: "Active thyroid hormone, hypothyroidism/hyperthyroidism" },
    { name: "Free T3 (FT3)", reference: "2.3-4.2", unit: "pg/mL", significance: "Active T3, hyperthyroidism assessment" },
    { name: "Total T4", reference: "5.0-12.0", unit: "μg/dL", significance: "Includes protein-bound hormone" },
    { name: "Total T3", reference: "80-200", unit: "ng/dL", significance: "T3 toxicosis evaluation" },
    { name: "Thyroid Peroxidase Ab (TPO)", reference: "<35", unit: "IU/mL", significance: "Hashimoto's thyroiditis, autoimmune thyroid disease" },
  ],
  clinicalUse: ["Thyroid screening", "Hypothyroidism/hyperthyroidism", "Thyroid medication monitoring", "Pregnancy monitoring"]
};

const ClinicalChemistry = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Clinical Chemistry"
        subtitle="Laboratory Discipline"
        description="The quantitative analysis of chemical substances in blood, urine, and other body fluids to assess organ function, metabolic status, and guide diagnosis and treatment of disease."
        colorClass="discipline-chemistry"
      >
        <ContentSection title="Overview" icon={FlaskConical}>
          <p className="text-muted-foreground mb-4">
            Clinical chemistry, also known as clinical biochemistry, is the largest section of the clinical laboratory. 
            It encompasses the measurement of a wide array of analytes including electrolytes, enzymes, hormones, 
            metabolites, and therapeutic drugs to evaluate organ function and metabolic status.
          </p>
          <p className="text-muted-foreground mb-4">
            Modern clinical chemistry analyzers use sophisticated technologies including spectrophotometry, 
            ion-selective electrodes, immunoassays, and mass spectrometry. Automation has enabled high-throughput 
            testing with excellent precision, supporting rapid clinical decision-making.
          </p>
        </ContentSection>

        <ContentSection title="Core Chemistry Panels" icon={Activity}>
          <div className="space-y-8 not-prose">
            <TestPanel {...bmpPanel} />
            <TestPanel {...cmpPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Specialty Panels" icon={Heart}>
          <div className="space-y-8 not-prose">
            <TestPanel {...lipidPanel} />
            <TestPanel {...cardiacPanel} />
            <TestPanel {...thyroidPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Clinical Correlations" icon={Target}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Elevated Values - Clinical Significance"
              icon={TrendingUp}
              items={[
                "Hyperglycemia: Diabetes mellitus, stress response, Cushing's syndrome, pancreatitis",
                "Elevated creatinine/BUN: Acute kidney injury, chronic kidney disease, dehydration",
                "Hyperkalemia: Renal failure, ACE inhibitors, tissue destruction, hemolysis",
                "Elevated liver enzymes: Hepatitis, drug toxicity, alcoholic liver disease, biliary obstruction",
                "High troponin: Acute MI, myocarditis, pulmonary embolism, renal failure",
                "Elevated TSH: Primary hypothyroidism, TSH-secreting pituitary adenoma"
              ]}
            />
            <InfoCard
              title="Decreased Values - Clinical Significance"
              icon={TrendingDown}
              items={[
                "Hypoglycemia: Insulin overdose, insulinoma, adrenal insufficiency, sepsis",
                "Hyponatremia: SIADH, heart failure, cirrhosis, diuretic use, water intoxication",
                "Hypokalemia: Diuretics, vomiting/diarrhea, alkalosis, renal tubular acidosis",
                "Low albumin: Malnutrition, liver disease, nephrotic syndrome, inflammation",
                "Low TSH: Hyperthyroidism (Graves' disease), excessive thyroid medication",
                "Hypocalcemia: Hypoparathyroidism, vitamin D deficiency, chronic kidney disease"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Specialized Chemistry Testing" icon={Droplets}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Endocrine Testing</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Cortisol:</strong> Adrenal function, Cushing's/Addison's</p>
                <p><strong>ACTH:</strong> Pituitary-adrenal axis evaluation</p>
                <p><strong>Growth Hormone:</strong> Acromegaly, GH deficiency</p>
                <p><strong>PTH:</strong> Calcium metabolism, parathyroid disorders</p>
                <p><strong>Insulin/C-peptide:</strong> Insulin secretion assessment</p>
                <p><strong>HbA1c:</strong> Long-term glucose control (3 months)</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Tumor Markers</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>PSA:</strong> Prostate cancer screening/monitoring</p>
                <p><strong>CEA:</strong> Colorectal, lung, breast cancer</p>
                <p><strong>AFP:</strong> Hepatocellular carcinoma, germ cell tumors</p>
                <p><strong>CA-125:</strong> Ovarian cancer monitoring</p>
                <p><strong>CA 19-9:</strong> Pancreatic, biliary cancer</p>
                <p><strong>β-hCG:</strong> Pregnancy, gestational trophoblastic disease</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Therapeutic Drug Monitoring</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Vancomycin:</strong> Trough 10-20 μg/mL (varies)</p>
                <p><strong>Gentamicin:</strong> Peak 5-10, Trough &lt;2 μg/mL</p>
                <p><strong>Digoxin:</strong> 0.8-2.0 ng/mL therapeutic</p>
                <p><strong>Phenytoin:</strong> 10-20 μg/mL total</p>
                <p><strong>Lithium:</strong> 0.6-1.2 mEq/L therapeutic</p>
                <p><strong>Tacrolimus:</strong> 5-20 ng/mL (transplant-specific)</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Pre-analytical Considerations" icon={FlaskConical}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Specimen Requirements"
              icon={Droplets}
              items={[
                "Fasting specimens: Glucose (8-12 hr fast), lipid panel (9-12 hr fast)",
                "Timed specimens: Cortisol (AM/PM), drug levels (peak/trough)",
                "Serum separator tubes: Most chemistry tests",
                "EDTA plasma: HbA1c, ammonia (on ice)",
                "Lithium heparin: STAT chemistry, arterial blood gas",
                "Avoid hemolysis: Affects potassium, LDH, AST, bilirubin"
              ]}
            />
            <InfoCard
              title="Common Interferences"
              icon={AlertTriangle}
              items={[
                "Hemolysis: Falsely elevates K+, LDH, AST, phosphorus",
                "Lipemia: Interferes with spectrophotometric methods",
                "Icterus: May affect creatinine, albumin measurements",
                "Biotin: Interferes with streptavidin-biotin immunoassays",
                "Heterophilic antibodies: False positive/negative immunoassays",
                "Paraproteins: May interfere with electrolyte measurements"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">Panic Values Requiring Immediate Notification</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Electrolytes:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Sodium &lt;120 or &gt;160 mEq/L</li>
                    <li>• Potassium &lt;2.5 or &gt;6.5 mEq/L</li>
                    <li>• Calcium &lt;6.5 or &gt;13.0 mg/dL</li>
                    <li>• Magnesium &lt;1.0 or &gt;4.0 mEq/L</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Metabolic:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Glucose &lt;50 or &gt;500 mg/dL</li>
                    <li>• Creatinine &gt;10 mg/dL (new elevation)</li>
                    <li>• Ammonia &gt;100 μmol/L</li>
                    <li>• Lactate &gt;4 mmol/L</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Cardiac/Other:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Troponin: Rising pattern with symptoms</li>
                    <li>• Drug levels in toxic range</li>
                    <li>• pH &lt;7.20 or &gt;7.60</li>
                    <li>• Bilirubin &gt;15 mg/dL (neonates)</li>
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

export default ClinicalChemistry;
