"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Plus,
  FileText,
  Pill,
  AlertTriangle,
  Stethoscope,
  Activity,
  Heart,
  Thermometer,
  Scale,
  QrCode,
  ScanLine,
  AlertCircle,
  CheckCircle2,
  X,
  ClipboardList,
  Syringe,
  ShieldAlert,
  Camera,
} from "lucide-react";

// Mock patient data
const patientsList = [
  {
    id: "USER12345",
    name: "Ruchita Sharma",
    age: 30,
    gender: "Female",
    bloodGroup: "O+",
    allergies: ["Penicillin", "Sulfa drugs"],
    currentMedications: ["Paracetamol 500mg", "Vitamin B Complex"],
    conditions: ["Migraine", "Anemia"],
  },
  {
    id: "USER12346",
    name: "Amit Patel",
    age: 45,
    gender: "Male",
    bloodGroup: "A+",
    allergies: ["Aspirin"],
    currentMedications: ["Amlodipine 5mg", "Metformin 500mg"],
    conditions: ["Hypertension", "Type 2 Diabetes"],
  },
  {
    id: "USER12347",
    name: "Priya Verma",
    age: 28,
    gender: "Female",
    bloodGroup: "B+",
    allergies: [],
    currentMedications: ["Metformin 500mg", "Glimepiride 1mg"],
    conditions: ["Type 2 Diabetes"],
  },
];

// Drug interaction database (simplified)
const drugInteractions: Record<string, { interactsWith: string; severity: "high" | "moderate" | "low"; description: string }[]> = {
  "Aspirin": [
    { interactsWith: "Warfarin", severity: "high", description: "Increased risk of bleeding" },
    { interactsWith: "Ibuprofen", severity: "moderate", description: "Reduced cardioprotective effect" },
  ],
  "Metformin": [
    { interactsWith: "Contrast dye", severity: "high", description: "Risk of lactic acidosis" },
    { interactsWith: "Alcohol", severity: "moderate", description: "Increased hypoglycemia risk" },
  ],
  "Amlodipine": [
    { interactsWith: "Simvastatin", severity: "moderate", description: "Increased statin levels" },
    { interactsWith: "Grapefruit", severity: "low", description: "Increased drug absorption" },
  ],
  "Warfarin": [
    { interactsWith: "Vitamin K", severity: "high", description: "Reduced anticoagulant effect" },
    { interactsWith: "NSAIDs", severity: "high", description: "Increased bleeding risk" },
  ],
};

interface VitalSigns {
  bloodPressure: string;
  heartRate: string;
  temperature: string;
  weight: string;
  oxygenSaturation: string;
}

export function MedicalRecords() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<typeof patientsList[0] | null>(null);
  const [showNewRecordDialog, setShowNewRecordDialog] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showBreakGlassDialog, setShowBreakGlassDialog] = useState(false);
  const [breakGlassReason, setBreakGlassReason] = useState("");
  const [newPrescription, setNewPrescription] = useState("");
  const [drugAlerts, setDrugAlerts] = useState<{ drug: string; alerts: typeof drugInteractions["Aspirin"] }[]>([]);
  const [vitalSigns, setVitalSigns] = useState<VitalSigns>({
    bloodPressure: "",
    heartRate: "",
    temperature: "",
    weight: "",
    oxygenSaturation: "",
  });
  const [diagnosis, setDiagnosis] = useState("");
  const [clinicalNotes, setClinicalNotes] = useState("");

  const filteredPatients = patientsList.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Check drug interactions
  const checkDrugInteraction = (drug: string) => {
    const normalizedDrug = drug.split(" ")[0]; // Get just the drug name without dosage
    const interactions = drugInteractions[normalizedDrug];
    
    if (selectedPatient && interactions) {
      // Check against current medications
      const alerts: typeof drugInteractions["Aspirin"] = [];
      for (const med of selectedPatient.currentMedications) {
        const medName = med.split(" ")[0];
        const interaction = interactions.find(i => i.interactsWith === medName);
        if (interaction) {
          alerts.push(interaction);
        }
      }
      
      // Check against allergies
      if (selectedPatient.allergies.some(a => normalizedDrug.toLowerCase().includes(a.toLowerCase()))) {
        alerts.push({
          interactsWith: "Patient Allergy",
          severity: "high",
          description: `Patient is allergic to ${normalizedDrug}!`
        });
      }
      
      if (alerts.length > 0) {
        setDrugAlerts([{ drug, alerts }]);
      } else {
        setDrugAlerts([]);
      }
    }
  };

  const handleAddPrescription = () => {
    if (newPrescription) {
      checkDrugInteraction(newPrescription);
    }
  };

  const handleQRScan = () => {
    // Simulate QR scan result
    setTimeout(() => {
      setShowQRScanner(false);
      setSearchTerm("USER12345");
      const patient = patientsList.find(p => p.id === "USER12345");
      if (patient) setSelectedPatient(patient);
    }, 1500);
  };

  const handleBreakGlassAccess = () => {
    // Log break-glass access
    console.log("[v0] Emergency break-glass access granted", {
      reason: breakGlassReason,
      timestamp: new Date().toISOString(),
      user: "Dr. Anya Sharma",
    });
    setShowBreakGlassDialog(false);
    setBreakGlassReason("");
    // Grant access to restricted records
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Medical Records
          </h1>
          <p className="text-muted-foreground mt-1">
            Enter diagnoses, prescriptions, and clinical notes
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowQRScanner(true)}
            className="border-border text-foreground bg-transparent"
          >
            <QrCode className="w-4 h-4 mr-2" />
            Scan Patient QR
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowBreakGlassDialog(true)}
            className="border-destructive text-destructive bg-transparent hover:bg-destructive/10"
          >
            <ShieldAlert className="w-4 h-4 mr-2" />
            Emergency Access
          </Button>
        </div>
      </div>

      {/* Search and Patient Selection */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search patient by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-secondary border-border text-foreground"
              />
            </div>
            <Button
              onClick={() => setShowQRScanner(true)}
              variant="secondary"
              className="bg-secondary text-secondary-foreground"
            >
              <ScanLine className="w-4 h-4 mr-2" />
              Scan Barcode
            </Button>
          </div>

          {/* Patient Search Results */}
          {searchTerm && !selectedPatient && (
            <div className="mt-4 space-y-2">
              {filteredPatients.map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className="w-full p-3 flex items-center gap-3 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors text-left"
                >
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {patient.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-card-foreground">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">{patient.id}</p>
                  </div>
                  <Badge className="bg-primary text-primary-foreground">{patient.bloodGroup}</Badge>
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selected Patient View */}
      {selectedPatient && (
        <div className="space-y-6">
          {/* Patient Header */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                      {selectedPatient.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-xl font-bold text-card-foreground">{selectedPatient.name}</h2>
                    <p className="text-muted-foreground">{selectedPatient.id}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge className="bg-primary text-primary-foreground">{selectedPatient.age} yrs</Badge>
                      <Badge className="bg-primary text-primary-foreground">{selectedPatient.gender}</Badge>
                      <Badge className="bg-primary text-primary-foreground">{selectedPatient.bloodGroup}</Badge>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedPatient(null)}
                  className="text-muted-foreground"
                >
                  <X className="w-4 h-4 mr-2" />
                  Close
                </Button>
              </div>

              {/* Allergies & Alerts */}
              {selectedPatient.allergies.length > 0 && (
                <div className="mt-4 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                  <div className="flex items-center gap-2 text-destructive mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-semibold">Allergies Alert</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.allergies.map((allergy, idx) => (
                      <Badge key={idx} className="bg-destructive text-destructive-foreground">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Current Medications */}
              <div className="mt-4 p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-2 text-card-foreground mb-2">
                  <Pill className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Current Medications</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedPatient.currentMedications.map((med, idx) => (
                    <Badge key={idx} variant="outline" className="border-border text-muted-foreground">
                      {med}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Conditions */}
              <div className="mt-4 p-3 bg-secondary rounded-lg">
                <div className="flex items-center gap-2 text-card-foreground mb-2">
                  <ClipboardList className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Active Conditions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedPatient.conditions.map((condition, idx) => (
                    <Badge key={idx} className="bg-warning/10 text-warning border-0">
                      {condition}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Records Tabs */}
          <Tabs defaultValue="vitals" className="w-full">
            <TabsList className="w-full justify-start bg-secondary border border-border p-1 h-auto flex-wrap">
              <TabsTrigger value="vitals" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Activity className="w-4 h-4 mr-2" />
                Vital Signs
              </TabsTrigger>
              <TabsTrigger value="diagnosis" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Stethoscope className="w-4 h-4 mr-2" />
                Diagnosis
              </TabsTrigger>
              <TabsTrigger value="prescriptions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Pill className="w-4 h-4 mr-2" />
                Prescriptions
              </TabsTrigger>
              <TabsTrigger value="notes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <FileText className="w-4 h-4 mr-2" />
                Clinical Notes
              </TabsTrigger>
            </TabsList>

            {/* Vital Signs Tab */}
            <TabsContent value="vitals" className="mt-4">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-card-foreground">Record Vital Signs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-card-foreground">
                        <Heart className="w-4 h-4 text-destructive" />
                        Blood Pressure
                      </Label>
                      <Input
                        placeholder="120/80 mmHg"
                        value={vitalSigns.bloodPressure}
                        onChange={(e) => setVitalSigns({ ...vitalSigns, bloodPressure: e.target.value })}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-card-foreground">
                        <Activity className="w-4 h-4 text-accent" />
                        Heart Rate
                      </Label>
                      <Input
                        placeholder="72 bpm"
                        value={vitalSigns.heartRate}
                        onChange={(e) => setVitalSigns({ ...vitalSigns, heartRate: e.target.value })}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-card-foreground">
                        <Thermometer className="w-4 h-4 text-warning" />
                        Temperature
                      </Label>
                      <Input
                        placeholder="98.6 F"
                        value={vitalSigns.temperature}
                        onChange={(e) => setVitalSigns({ ...vitalSigns, temperature: e.target.value })}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-card-foreground">
                        <Scale className="w-4 h-4 text-primary" />
                        Weight
                      </Label>
                      <Input
                        placeholder="65 kg"
                        value={vitalSigns.weight}
                        onChange={(e) => setVitalSigns({ ...vitalSigns, weight: e.target.value })}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 text-card-foreground">
                        <Activity className="w-4 h-4 text-success" />
                        Oxygen Saturation
                      </Label>
                      <Input
                        placeholder="98%"
                        value={vitalSigns.oxygenSaturation}
                        onChange={(e) => setVitalSigns({ ...vitalSigns, oxygenSaturation: e.target.value })}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Save Vital Signs
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Diagnosis Tab */}
            <TabsContent value="diagnosis" className="mt-4">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-card-foreground">Enter Diagnosis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Primary Diagnosis</Label>
                    <Select>
                      <SelectTrigger className="bg-secondary border-border text-foreground">
                        <SelectValue placeholder="Select or type diagnosis" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="migraine">Migraine</SelectItem>
                        <SelectItem value="hypertension">Hypertension</SelectItem>
                        <SelectItem value="diabetes">Type 2 Diabetes</SelectItem>
                        <SelectItem value="anxiety">Anxiety Disorder</SelectItem>
                        <SelectItem value="arthritis">Arthritis</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Additional Details</Label>
                    <Textarea
                      placeholder="Enter detailed diagnosis information..."
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      className="bg-secondary border-border text-foreground min-h-32"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">ICD-10 Code</Label>
                    <Input
                      placeholder="e.g., G43.909"
                      className="bg-secondary border-border text-foreground"
                    />
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Save Diagnosis
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Prescriptions Tab */}
            <TabsContent value="prescriptions" className="mt-4">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-card-foreground">Add Prescription</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Drug Interaction Alerts */}
                  {drugAlerts.length > 0 && (
                    <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                      <div className="flex items-center gap-2 text-destructive mb-3">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="font-semibold">Drug Interaction Alert!</span>
                      </div>
                      {drugAlerts.map((alert, idx) => (
                        <div key={idx} className="space-y-2">
                          <p className="text-sm text-destructive font-medium">
                            {alert.drug} has potential interactions:
                          </p>
                          {alert.alerts.map((a, aIdx) => (
                            <div key={aIdx} className="flex items-start gap-2 p-2 bg-card rounded">
                              <Badge
                                className={
                                  a.severity === "high"
                                    ? "bg-destructive text-destructive-foreground"
                                    : a.severity === "moderate"
                                    ? "bg-warning text-warning-foreground"
                                    : "bg-muted text-muted-foreground"
                                }
                              >
                                {a.severity}
                              </Badge>
                              <div>
                                <p className="text-sm font-medium text-card-foreground">
                                  Interacts with: {a.interactsWith}
                                </p>
                                <p className="text-xs text-muted-foreground">{a.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Medication Name</Label>
                      <Input
                        placeholder="e.g., Aspirin"
                        value={newPrescription}
                        onChange={(e) => {
                          setNewPrescription(e.target.value);
                          if (e.target.value.length > 2) {
                            checkDrugInteraction(e.target.value);
                          } else {
                            setDrugAlerts([]);
                          }
                        }}
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Dosage</Label>
                      <Input
                        placeholder="e.g., 500mg"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Frequency</Label>
                      <Select>
                        <SelectTrigger className="bg-secondary border-border text-foreground">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="once">Once daily</SelectItem>
                          <SelectItem value="twice">Twice daily</SelectItem>
                          <SelectItem value="thrice">Three times daily</SelectItem>
                          <SelectItem value="asneeded">As needed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-card-foreground">Duration</Label>
                      <Input
                        placeholder="e.g., 7 days"
                        className="bg-secondary border-border text-foreground"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Special Instructions</Label>
                    <Textarea
                      placeholder="e.g., Take after meals..."
                      className="bg-secondary border-border text-foreground"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleAddPrescription}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Prescription
                    </Button>
                    {drugAlerts.length > 0 && (
                      <Button
                        variant="outline"
                        onClick={() => setDrugAlerts([])}
                        className="border-warning text-warning bg-transparent hover:bg-warning/10"
                      >
                        Override Warning
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Clinical Notes Tab */}
            <TabsContent value="notes" className="mt-4">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-lg text-card-foreground">Clinical Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Consultation Notes</Label>
                    <Textarea
                      placeholder="Enter detailed clinical notes, observations, and recommendations..."
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      className="bg-secondary border-border text-foreground min-h-48"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Follow-up Recommendations</Label>
                    <Textarea
                      placeholder="Enter follow-up instructions and next appointment recommendations..."
                      className="bg-secondary border-border text-foreground min-h-24"
                    />
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Save Clinical Notes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* QR Scanner Dialog */}
      <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Scan Patient QR/Barcode</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-square bg-secondary rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-border">
              <Camera className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Position the QR code or barcode within the frame
              </p>
              <Button
                onClick={handleQRScan}
                className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <ScanLine className="w-4 h-4 mr-2" />
                Simulate Scan
              </Button>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Or enter patient ID manually
              </p>
              <Input
                placeholder="Enter Patient ID"
                className="mt-2 bg-secondary border-border text-foreground"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowQRScanner(false);
                }}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Break Glass Dialog */}
      <Dialog open={showBreakGlassDialog} onOpenChange={setShowBreakGlassDialog}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" />
              Emergency Break-Glass Access
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <p className="text-sm text-destructive">
                <strong>Warning:</strong> You are about to access restricted patient records without prior consent.
                This action will be logged and audited. Only use in genuine emergency situations.
              </p>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Reason for Emergency Access</Label>
              <Textarea
                placeholder="Describe the emergency situation requiring immediate access..."
                value={breakGlassReason}
                onChange={(e) => setBreakGlassReason(e.target.value)}
                className="bg-secondary border-border text-foreground min-h-24"
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Patient ID</Label>
              <Input
                placeholder="Enter patient ID"
                className="bg-secondary border-border text-foreground"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowBreakGlassDialog(false)}
              className="border-border text-foreground bg-transparent"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBreakGlassAccess}
              disabled={!breakGlassReason}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              <ShieldAlert className="w-4 h-4 mr-2" />
              Grant Emergency Access
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
