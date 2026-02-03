"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { DashboardOverview } from "@/components/dashboard/overview";
import { Patients } from "@/components/dashboard/patients";
import { Appointments } from "@/components/dashboard/appointments";
import { Consultations } from "@/components/dashboard/consultations";
import { DataRequests } from "@/components/dashboard/data-requests";
import { MedicalRecords } from "@/components/dashboard/medical-records";
import { StaffManagement } from "@/components/dashboard/staff-management";
import { Billing } from "@/components/dashboard/billing";
import { Reports } from "@/components/dashboard/reports";
import { Settings } from "@/components/dashboard/settings";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "patients":
        return <Patients />;
      case "appointments":
        return <Appointments />;
      case "consultations":
        return <Consultations />;
      case "requests":
        return <DataRequests />;
      case "records":
        return <MedicalRecords />;
      case "staff":
        return <StaffManagement />;
      case "billing":
        return <Billing />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 lg:ml-0">
        {/* Top Header - Desktop */}
        <header className="hidden lg:flex sticky top-0 z-30 items-center justify-between bg-card border-b border-border px-6 py-4">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search patients, appointments, records..."
              className="pl-10 bg-secondary border-border text-foreground"
            />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-accent text-accent-foreground text-xs">
                3
              </Badge>
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-4 sm:p-6 lg:p-8 pt-20 lg:pt-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
