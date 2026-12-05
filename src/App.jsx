import { useEffect, useState } from "react";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { EvaluationForm } from "@/sections/EvaluationForm";
import { FaqLocation } from "@/sections/FaqLocation";
import { Hero } from "@/sections/Hero";
import { MedicalStaff } from "@/sections/MedicalStaff";
import { ProcessSteps } from "@/sections/ProcessSteps";
import { Promotions } from "@/sections/Promotions";
import { TreatmentsCatalog } from "@/sections/TreatmentsCatalog";

export function App() {
  const [theme, setTheme] = useState("light");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [selectedObjective, setSelectedObjective] = useState("Todos");
  const [preselectedTreatment, setPreselectedTreatment] = useState("");
  const [preselectionTrigger, setPreselectionTrigger] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleNavigateCategory = (categoryFilter) => {
    setSelectedCategory(categoryFilter);
    setSelectedObjective("Todos");
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const targetId = isMobile ? "lista-tratamientos" : "tratamientos";

    window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  const handleRequestEvaluation = (treatmentName) => {
    setPreselectedTreatment(treatmentName);
    setPreselectionTrigger((count) => count + 1);
    const formSection = document.getElementById("evaluacion");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigateCategory={handleNavigateCategory}
      />

      <main>
        <Hero />
        <TreatmentsCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedObjective={selectedObjective}
          onSelectObjective={setSelectedObjective}
          onRequestEvaluation={handleRequestEvaluation}
        />
        <ProcessSteps />
        <Promotions onRequestEvaluation={handleRequestEvaluation} />
        <MedicalStaff />
        <FaqLocation />
        <EvaluationForm
          preselectedTreatment={preselectedTreatment}
          preselectionTrigger={preselectionTrigger}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
