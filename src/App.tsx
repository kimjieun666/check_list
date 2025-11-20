"use client";

import { useState } from "react";
import { CustomerForm } from "./components/CustomerForm";
import { CustomerReport } from "./components/CustomerReport";
import { Navigation } from "./components/Navigation";

export default function App() {
  const [activeTab, setActiveTab] = useState<"form" | "report">("form");

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        {activeTab === "form" && <CustomerForm />}
        {activeTab === "report" && <CustomerReport />}
      </div>
    </div>
  );
}