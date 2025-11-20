"use client";

import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { FileText, UserPlus } from "lucide-react";

interface NavigationProps {
  activeTab: "form" | "report";
  onTabChange: (tab: "form" | "report") => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex gap-2 justify-center">
          <Button
            variant={activeTab === "form" ? "default" : "outline"}
            onClick={() => onTabChange("form")}
            className="flex items-center gap-2"
          >
            <UserPlus className="h-4 w-4" />
            Input Data Pelanggan
          </Button>
          <Button
            variant={activeTab === "report" ? "default" : "outline"}
            onClick={() => onTabChange("report")}
            className="flex items-center gap-2"
          >
            <FileText className="h-4 w-4" />
            Laporan Pelanggan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}