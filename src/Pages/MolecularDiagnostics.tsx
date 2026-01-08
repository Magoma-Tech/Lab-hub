import Header from "../Components/Header";
import Footer from "../Components/Footer";
import DisciplineLayout from "../Components/DisciplineLayout";
import ContentSection from "../Components/ContentSection";
import TestPanel from "../Components/TestPanel";
import InfoCard from "../Components/InfoCard";
import { Dna, AlertTriangle, Target, Microscope, Activity, FlaskConical, Zap, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../Components/ui/card";
import { Badge } from "../Components/ui/badge";

const infectiousMolecularPanel = {
  title: "Infectious Disease Molecular Testing",
  description: "Nucleic acid-based detection of pathogenic microorganisms.",
  tests: [
    { name: "SARS-CoV-2 (COVID-19) PCR", reference: "Not Detected", unit: "Ct value", significance: "Active COVID-19 infection" },
    { name: "Influenza A/B PCR", reference: "Not Detected", unit: "", significance: "Influenza diagnosis, subtyping" },
    { name: "RSV PCR", reference: "Not Detected", unit: "", significance: "Respiratory syncytial virus infection" },
    { name: "HIV-1 Viral Load", reference: "<20-50 (undetectable)", unit: "copies/mL", significance: "Treatment monitoring, transmission risk" },
    { name: "HCV Viral Load", reference: "Not Detected", unit: "IU/mL", significance: "Active infection, treatment response" },
    { name: "HBV DNA Quantitative", reference: "Not Detected or <20", unit: "IU/mL", significance: "Viral replication, treatment monitoring" },
    { name: "CMV Viral Load", reference: "<200 (transplant)", unit: "copies/mL", significance: "Transplant monitoring, antiviral therapy" },
    { name: "EBV Viral Load", reference: "Varies by population", unit: "copies/mL", significance: "PTLD risk, chronic active EBV" },
    { name: "CT/GC NAAT", reference: "Not Detected", unit: "", significance: "Chlamydia and gonorrhea screening" },
    { name: "Trichomonas NAAT", reference: "Not Detected", unit: "", significance: "Most sensitive method for T. vaginalis" },
  ],
  clinicalUse: ["Rapid pathogen detection", "Viral load monitoring", "Treatment response", "Resistance testing"]
};

const geneticTestingPanel = {
  title: "Inherited Genetic Disorders",
  description: "Molecular testing for hereditary conditions and carrier screening.",
  tests: [
    { name: "Cystic Fibrosis (CFTR mutations)", reference: "No pathogenic variants", unit: "", significance: "CF diagnosis, carrier screening" },
    { name: "Factor V Leiden", reference: "Negative (wild type)", unit: "", significance: "Thrombophilia, VTE risk" },
    { name: "Prothrombin G20210A", reference: "Negative (wild type)", unit: "", significance: "Thrombophilia, VTE risk" },
    { name: "MTHFR C677T/A1298C", reference: "Genotype reported", unit: "", significance: "Hyperhomocysteinemia (limited clinical utility)" },
    { name: "HFE Gene (Hereditary Hemochromatosis)", reference: "No mutations", unit: "", significance: "C282Y, H63D mutations, iron overload" },
    { name: "Sickle Cell/Hemoglobinopathy", reference: "Normal hemoglobin", unit: "", significance: "Sickle cell disease/trait, thalassemias" },
    { name: "Fragile X (FMR1)", reference: "Normal repeat size", unit: "CGG repeats", significance: "Intellectual disability, premature ovarian failure" },
    { name: "Spinal Muscular Atrophy (SMN1)", reference: "Two copies", unit: "copy number", significance: "SMA diagnosis, carrier screening" },
  ],
  clinicalUse: ["Prenatal screening", "Carrier testing", "Diagnostic confirmation", "Family planning"]
};

const oncologyMolecularPanel = {
  title: "Oncology Molecular Testing",
  description: "Tumor molecular profiling for diagnosis, prognosis, and targeted therapy selection.",
  tests: [
    { name: "BCR-ABL1 (Philadelphia chromosome)", reference: "Not Detected", unit: "% IS", significance: "CML diagnosis, treatment monitoring" },
    { name: "EGFR Mutation Analysis", reference: "No mutations", unit: "", significance: "NSCLC targeted therapy (erlotinib, osimertinib)" },
    { name: "KRAS/NRAS Mutations", reference: "Wild type", unit: "", significance: "Colorectal cancer anti-EGFR therapy eligibility" },
    { name: "BRAF V600E/K", reference: "Not Detected", unit: "", significance: "Melanoma, colorectal, thyroid (vemurafenib)" },
    { name: "HER2 Amplification", reference: "Not Amplified", unit: "ratio", significance: "Breast cancer (trastuzumab eligibility)" },
    { name: "PD-L1 Expression", reference: "TPS/CPS reported", unit: "%", significance: "Immunotherapy eligibility" },
    { name: "Microsatellite Instability (MSI)", reference: "MSS (stable)", unit: "", significance: "Lynch syndrome, immunotherapy response" },
    { name: "ALK Rearrangement", reference: "Negative", unit: "", significance: "NSCLC targeted therapy (crizotinib)" },
    { name: "ROS1 Rearrangement", reference: "Negative", unit: "", significance: "NSCLC targeted therapy" },
  ],
  clinicalUse: ["Targeted therapy selection", "Prognosis assessment", "Treatment monitoring", "Resistance detection"]
};

const pharmacogenomicsPanel = {
  title: "Pharmacogenomics",
  description: "Genetic testing to guide drug selection and dosing.",
  tests: [
    { name: "CYP2C19 Genotype", reference: "Normal metabolizer", unit: "", significance: "Clopidogrel, PPIs, antidepressants" },
    { name: "CYP2D6 Genotype", reference: "Normal metabolizer", unit: "", significance: "Codeine, tamoxifen, antidepressants" },
    { name: "CYP2C9/VKORC1", reference: "Normal metabolizer", unit: "", significance: "Warfarin dosing" },
    { name: "HLA-B*57:01", reference: "Negative", unit: "", significance: "Abacavir hypersensitivity" },
    { name: "HLA-B*15:02", reference: "Negative", unit: "", significance: "Carbamazepine SJS/TEN risk (Asian populations)" },
    { name: "TPMT/NUDT15", reference: "Normal activity", unit: "", significance: "Thiopurine (azathioprine, 6-MP) toxicity" },
    { name: "DPYD", reference: "Normal metabolizer", unit: "", significance: "5-FU, capecitabine toxicity" },
    { name: "UGT1A1*28", reference: "Normal", unit: "", significance: "Irinotecan toxicity, Gilbert syndrome" },
  ],
  clinicalUse: ["Drug selection", "Dose optimization", "Adverse event prevention", "Personalized medicine"]
};

const MolecularDiagnostics = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <DisciplineLayout
        title="Molecular Diagnostics"
        subtitle="Laboratory Discipline"
        description="The application of nucleic acid-based technologies for disease diagnosis, genetic testing, pharmacogenomics, and personalized medicine through detection and analysis of DNA and RNA."
        colorClass="discipline-molecular"
      >
        <ContentSection title="Overview" icon={Dna}>
          <p className="text-muted-foreground mb-4">
            Molecular diagnostics represents one of the fastest-growing areas of laboratory medicine, utilizing 
            DNA and RNA analysis for disease diagnosis, prognosis, and treatment selection. This field has 
            revolutionized infectious disease testing, oncology, and genetic medicine.
          </p>
          <p className="text-muted-foreground mb-4">
            Key technologies include polymerase chain reaction (PCR), real-time quantitative PCR, next-generation 
            sequencing (NGS), digital PCR, and various nucleic acid amplification techniques (NAATs). These methods 
            provide exceptional sensitivity and specificity for pathogen detection, mutation analysis, and gene 
            expression profiling.
          </p>
        </ContentSection>

        <ContentSection title="Molecular Technologies" icon={Zap}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose mb-8">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">PCR-Based Methods</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Real-time PCR (qPCR):</strong> Quantitative detection, viral loads</p>
                <p><strong>Digital PCR (dPCR):</strong> Absolute quantification, rare variants</p>
                <p><strong>RT-PCR:</strong> RNA detection, gene expression</p>
                <p><strong>Multiplex PCR:</strong> Respiratory pathogen panels</p>
                <p><strong>Nested PCR:</strong> Enhanced sensitivity</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Sequencing Technologies</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>Sanger Sequencing:</strong> Gold standard, single gene analysis</p>
                <p><strong>NGS Panels:</strong> Targeted multi-gene analysis</p>
                <p><strong>Whole Exome (WES):</strong> All protein-coding regions</p>
                <p><strong>Whole Genome (WGS):</strong> Complete genome analysis</p>
                <p><strong>RNA-Seq:</strong> Transcriptome profiling</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-serif">Other Technologies</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p><strong>FISH:</strong> Chromosomal rearrangements, amplifications</p>
                <p><strong>Microarray:</strong> SNP analysis, copy number variants</p>
                <p><strong>MLPA:</strong> Copy number, deletions/duplications</p>
                <p><strong>Isothermal Amplification:</strong> LAMP, rapid testing</p>
                <p><strong>Mass Spectrometry:</strong> MALDI-TOF for ID</p>
              </CardContent>
            </Card>
          </div>
        </ContentSection>

        <ContentSection title="Infectious Disease Testing" icon={Shield}>
          <div className="space-y-8 not-prose">
            <TestPanel {...infectiousMolecularPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Genetic & Hereditary Testing" icon={Dna}>
          <div className="space-y-8 not-prose">
            <TestPanel {...geneticTestingPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Oncology Molecular Profiling" icon={Target}>
          <div className="space-y-8 not-prose">
            <TestPanel {...oncologyMolecularPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Pharmacogenomics" icon={Activity}>
          <div className="space-y-8 not-prose">
            <TestPanel {...pharmacogenomicsPanel} />
          </div>
        </ContentSection>

        <ContentSection title="Clinical Correlations" icon={FlaskConical}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Molecular Testing Applications"
              icon={Dna}
              items={[
                "Infectious Disease: Pathogen identification, viral load monitoring, resistance detection",
                "Oncology: Driver mutation identification, therapy selection, minimal residual disease",
                "Hematologic Malignancies: BCR-ABL monitoring, JAK2 V617F, clonal expansion tracking",
                "Prenatal Testing: Cell-free fetal DNA (NIPT), carrier screening, diagnostic testing",
                "Transplant: HLA typing, chimerism analysis, rejection monitoring",
                "Inherited Disease: Diagnostic confirmation, carrier detection, predictive testing"
              ]}
            />
            <InfoCard
              title="Interpretation Considerations"
              icon={Microscope}
              items={[
                "Variants of Uncertain Significance (VUS): Require careful clinical correlation",
                "Sensitivity limitations: Negative results don't exclude low-level disease",
                "Specificity concerns: Contamination, sample mix-up, PCR inhibition",
                "Turnaround time: Ranges from hours (rapid PCR) to weeks (NGS panels)",
                "Cost considerations: Complex testing requires appropriate utilization",
                "Genetic counseling: Required for many hereditary test results"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Next-Generation Sequencing in Oncology" icon={Target}>
          <Card className="shadow-card not-prose mb-8">
            <CardHeader className="bg-muted/50 border-b">
              <CardTitle className="text-lg font-serif">Comprehensive Genomic Profiling (CGP)</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge>Key Features</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>Multi-gene panels:</strong> 300-500+ cancer-related genes</li>
                    <li><strong>Mutation types:</strong> SNVs, indels, CNAs, fusions, MSI, TMB</li>
                    <li><strong>Clinical trials:</strong> Matches patients to available trials</li>
                    <li><strong>Resistance mechanisms:</strong> Detects emerging resistance mutations</li>
                    <li><strong>Liquid biopsy:</strong> ctDNA for non-invasive monitoring</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Badge variant="secondary">Clinical Utility</Badge>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>NSCLC:</strong> EGFR, ALK, ROS1, KRAS, BRAF, RET, MET, NTRK</li>
                    <li><strong>Breast:</strong> HER2, PIK3CA, ESR1, BRCA1/2</li>
                    <li><strong>Colorectal:</strong> KRAS, NRAS, BRAF, MSI, HER2</li>
                    <li><strong>Melanoma:</strong> BRAF, NRAS, KIT, NF1</li>
                    <li><strong>Pan-tumor:</strong> TMB-H, MSI-H for immunotherapy</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </ContentSection>

        <ContentSection title="Quality & Pre-analytical Considerations" icon={FlaskConical}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
            <InfoCard
              title="Specimen Requirements"
              icon={Activity}
              items={[
                "FFPE tissue: Most common for solid tumors, DNA quality may be compromised",
                "Fresh/frozen tissue: Preferred for RNA analysis, better nucleic acid quality",
                "Blood (EDTA): Plasma for ctDNA, whole blood for germline testing",
                "Specific tubes: Cell-free DNA tubes (Streck) preserve cfDNA stability",
                "Bone marrow: Hematologic malignancies, MRD monitoring",
                "Swabs: Respiratory specimens, STI testing (appropriate transport media)"
              ]}
            />
            <InfoCard
              title="Quality Control"
              icon={AlertTriangle}
              items={[
                "Nucleic acid quantity: Minimum input requirements (ng of DNA/RNA)",
                "Quality assessment: DIN/RIN scores, fragment size analysis",
                "Contamination controls: No-template controls, positive controls",
                "Coverage metrics: Depth of coverage, uniformity for NGS",
                "Sensitivity thresholds: Limit of detection (LOD), allele frequency cutoffs",
                "Validation: Analytical and clinical validation per regulatory requirements"
              ]}
            />
          </div>
        </ContentSection>

        <ContentSection title="Critical Values" icon={AlertTriangle}>
          <Card className="shadow-card border-destructive/50 not-prose">
            <CardHeader className="bg-destructive/5 border-b">
              <CardTitle className="text-lg font-serif text-destructive">Results Requiring Immediate Notification</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-2">Infectious Disease:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• HIV-1 viral load detectable (previously undetectable)</li>
                    <li>• M. tuberculosis complex detected (NAAT)</li>
                    <li>• Carbapenemase gene detected (CRE)</li>
                    <li>• Significant drug resistance mutations</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">Oncology/Genetics:</p>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Actionable mutation with available targeted therapy</li>
                    <li>• BCR-ABL1 rising or loss of response</li>
                    <li>• Incidental pathogenic germline finding</li>
                    <li>• Pharmacogenomic result requiring immediate action</li>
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

export default MolecularDiagnostics;
