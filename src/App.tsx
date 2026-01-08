

import { TooltipProvider } from "./Components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./Pages/Index";
import Hematology from "./Pages/Hematology";
import Microbiology from "./Pages/Microbiology";
import ClinicalChemistry from "./Pages/ClinicalChemistry";
import Immunology from "./Pages/Immunology";
import MolecularDiagnostics from "./Pages/MolecularDiagnostics";
import PointOfCare from "./Pages/PointOfCare";
import NotFound from "./Pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/hematology" element={<Hematology />} />
          <Route path="/microbiology" element={<Microbiology />} />
          <Route path="/clinical-chemistry" element={<ClinicalChemistry />} />
          <Route path="/immunology" element={<Immunology />} />
          <Route path="/molecular-diagnostics" element={<MolecularDiagnostics />} />
          <Route path="/point-of-care" element={<PointOfCare />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
