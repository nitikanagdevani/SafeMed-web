"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
  Filter,
  Plus,
  Eye,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Droplets,
  Ruler,
  Weight,
  X,
  Shield,
  ShieldCheck,
  ShieldX,
  Clock,
  FileText,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  ScanLine,
} from "lucide-react";

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  height: string;
  weight: string;
  dob: string;
  userId: string;
  lastVisit: string;
  condition: string;
  status: "active" | "inactive";
  consentStatus: "active" | "pending" | "expired" | "none";
  consentExpiry?: string;
  allergies: string[];
  currentMedications: string[];
}

const patientsData: Patient[] = [
  {
    id: 1,
    name: "Ruchita Sharma",
    age: 30,
    gender: "Female",
    phone: "+91 98765 43210",
    email: "ruchita.sharma@email.com",
    bloodGroup: "O+",
    address: "123 Main Street, Mumbai, Maharashtra",
    height: "165 cm",
    weight: "58 kg",
    dob: "15/03/1995",
    userId: "USER12345",
    lastVisit: "05 Jul 2025",
    condition: "Migraine",
    status: "active",
    consentStatus: "active",
    consentExpiry: "31 Dec 2025",
    allergies: ["Penicillin", "Sulfa drugs"],
    currentMedications: ["Paracetamol 500mg", "Vitamin B Complex"],
  },
  {
    id: 2,
    name: "Amit Patel",
    age: 45,
    gender: "Male",
    phone: "+91 98123 45678",
    email: "amit.patel@email.com",
    bloodGroup: "A+",
    address: "456 Oak Avenue, Delhi",
    height: "175 cm",
    weight: "78 kg",
    dob: "22/08/1980",
    userId: "USER12346",
    lastVisit: "04 Jul 2025",
    condition: "Hypertension",
    status: "active",
    consentStatus: "active",
    consentExpiry: "15 Nov 2025",
    allergies: ["Aspirin"],
    currentMedications: ["Amlodipine 5mg", "Metformin 500mg"],
  },
  {
    id: 3,
    name: "Priya Verma",
    age: 28,
    gender: "Female",
    phone: "+91 87654 32109",
    email: "priya.verma@email.com",
    bloodGroup: "B+",
    address: "789 Pine Road, Bangalore",
    height: "160 cm",
    weight: "52 kg",
    dob: "10/11/1997",
    userId: "USER12347",
    lastVisit: "03 Jul 2025",
    condition: "Diabetes",
    status: "active",
    consentStatus: "pending",
    allergies: [],
    currentMedications: ["Metformin 500mg", "Glimepiride 1mg"],
  },
  {
    id: 4,
    name: "Rahul Kumar",
    age: 35,
    gender: "Male",
    phone: "+91 76543 21098",
    email: "rahul.kumar@email.com",
    bloodGroup: "AB+",
    address: "321 Elm Street, Chennai",
    height: "180 cm",
    weight: "82 kg",
    dob: "05/06/1990",
    userId: "USER12348",
    lastVisit: "01 Jul 2025",
    condition: "Back Pain",
    status: "inactive",
    consentStatus: "expired",
    consentExpiry: "01 Jun 2025",
    allergies: [],
    currentMedications: ["Ibuprofen 400mg"],
  },
  {
    id: 5,
    name: "Sneha Gupta",
    age: 42,
    gender: "Female",
    phone: "+91 65432 10987",
    email: "sneha.gupta@email.com",
    bloodGroup: "O-",
    address: "654 Maple Lane, Pune",
    height: "158 cm",
    weight: "65 kg",
    dob: "18/02/1983",
    userId: "USER12349",
    lastVisit: "28 Jun 2025",
    condition: "Thyroid",
    status: "active",
    consentStatus: "active",
    consentExpiry: "28 Feb 2026",
    allergies: ["Iodine"],
    currentMedications: ["Levothyroxine 50mcg"],
  },
  {
    id: 6,
    name: "Vikram Singh",
    age: 55,
    gender: "Male",
    phone: "+91 54321 09876",
    email: "vikram.singh@email.com",
    bloodGroup: "A-",
    address: "987 Cedar Ave, Hyderabad",
    height: "172 cm",
    weight: "88 kg",
    dob: "30/09/1970",
    userId: "USER12350",
    lastVisit: "25 Jun 2025",
    condition: "Heart Condition",
    status: "active",
    consentStatus: "none",
    allergies: ["NSAIDs"],
    currentMedications: ["Aspirin 75mg", "Atorvastatin 20mg", "Ramipril 5mg"],
  },
];

const consentStatusConfig = {
  active: { color: "bg-success/10 text-success", icon: ShieldCheck, label: "Consent Active" },
  pending: { color: "bg-warning/10 text-warning", icon: Clock, label: "Consent Pending" },
  expired: { color: "bg-destructive/10 text-destructive", icon: ShieldX, label: "Consent Expired" },
  none: { color: "bg-muted text-muted-foreground", icon: Shield, label: "No Consent" },
};

export function Patients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showRequestAccessDialog, setShowRequestAccessDialog] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [accessRequestPatient, setAccessRequestPatient] = useState<Patient | null>(null);
  const [accessJustification, setAccessJustification] = useState("");
  const [accessType, setAccessType] = useState("");
  const [consentFilter, setConsentFilter] = useState<string>("all");

  const filteredPatients = patientsData.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesConsent =
      consentFilter === "all" || patient.consentStatus === consentFilter;
    return matchesSearch && matchesConsent;
  });

  const handleRequestAccess = (patient: Patient) => {
    setAccessRequestPatient(patient);
    setShowRequestAccessDialog(true);
  };

  const handleSubmitAccessRequest = () => {
    console.log("Access request submitted:", {
      patient: accessRequestPatient?.userId,
      type: accessType,
      justification: accessJustification,
      timestamp: new Date().toISOString(),
      requestedBy: "Dr. Anya Sharma",
    });
    setShowRequestAccessDialog(false);
    setAccessJustification("");
    setAccessType("");
    setAccessRequestPatient(null);
  };

  const handleQRScan = () => {
    setTimeout(() => {
      setShowQRScanner(false);
      setSearchTerm("USER12345");
    }, 1500);
  };

  const activeConsentCount = patientsData.filter((p) => p.consentStatus === "active").length;
  const pendingConsentCount = patientsData.filter((p) => p.consentStatus === "pending").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Patients Under Care
          </h1>
          <p className="text-muted-foreground mt-1">
            View patients with active consent and manage access requests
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
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Patient
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{activeConsentCount}</p>
              <p className="text-sm text-muted-foreground">Active Consent</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{pendingConsentCount}</p>
              <p className="text-sm text-muted-foreground">Pending Consent</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{patientsData.length}</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
              <ShieldX className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {patientsData.filter((p) => p.consentStatus === "expired" || p.consentStatus === "none").length}
              </p>
              <p className="text-sm text-muted-foreground">Need Consent</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, ID, or condition..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card border-border text-foreground"
          />
        </div>
        <Select value={consentFilter} onValueChange={setConsentFilter}>
          <SelectTrigger className="w-full sm:w-48 bg-card border-border text-foreground">
            <SelectValue placeholder="Filter by consent" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Patients</SelectItem>
            <SelectItem value="active">Active Consent</SelectItem>
            <SelectItem value="pending">Pending Consent</SelectItem>
            <SelectItem value="expired">Expired Consent</SelectItem>
            <SelectItem value="none">No Consent</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          onClick={() => setShowQRScanner(true)}
          className="border-border text-foreground bg-transparent sm:hidden"
        >
          <ScanLine className="w-4 h-4 mr-2" />
          Scan
        </Button>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPatients.map((patient) => {
          const ConsentIcon = consentStatusConfig[patient.consentStatus].icon;
          return (
            <Card
              key={patient.id}
              className="border-border bg-card hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-14 h-14 border-2 border-primary/20">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {patient.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-card-foreground">
                        {patient.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {patient.userId}
                      </p>
                    </div>
                  </div>
                  <Badge
                    className={
                      patient.status === "active"
                        ? "bg-success/10 text-success border-0"
                        : "bg-muted text-muted-foreground border-0"
                    }
                  >
                    {patient.status}
                  </Badge>
                </div>

                {/* Consent Status */}
                <div className={`p-2.5 rounded-lg mb-4 ${consentStatusConfig[patient.consentStatus].color.replace("text-", "bg-").replace("/10", "/5")}`}>
                  <div className="flex items-center gap-2">
                    <ConsentIcon className={`w-4 h-4 ${consentStatusConfig[patient.consentStatus].color.split(" ")[1]}`} />
                    <span className={`text-sm font-medium ${consentStatusConfig[patient.consentStatus].color.split(" ")[1]}`}>
                      {consentStatusConfig[patient.consentStatus].label}
                    </span>
                  </div>
                  {patient.consentExpiry && patient.consentStatus === "active" && (
                    <p className="text-xs text-muted-foreground mt-1 ml-6">
                      Expires: {patient.consentExpiry}
                    </p>
                  )}
                </div>

                {/* Info Pills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-primary rounded-full">
                    <span className="text-xs text-primary-foreground">
                      {patient.age} yrs
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-primary rounded-full">
                    <span className="text-xs text-primary-foreground">
                      {patient.gender}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-primary rounded-full">
                    <span className="text-xs text-primary-foreground">
                      {patient.bloodGroup}
                    </span>
                  </div>
                </div>

                {/* Allergies Alert */}
                {patient.allergies.length > 0 && (
                  <div className="p-2 bg-destructive/10 rounded-lg mb-3">
                    <div className="flex items-center gap-1 text-destructive text-xs">
                      <AlertTriangle className="w-3 h-3" />
                      <span className="font-medium">Allergies:</span>
                      <span>{patient.allergies.join(", ")}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Last visit: {patient.lastVisit}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-accent/10 text-accent border-0"
                    >
                      {patient.condition}
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-2">
                  {patient.consentStatus === "active" ? (
                    <Button
                      onClick={() => setSelectedPatient(patient)}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Records
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleRequestAccess(patient)}
                      className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Request Access
                    </Button>
                  )}
                  <Button
                    onClick={() => setSelectedPatient(patient)}
                    variant="outline"
                    size="icon"
                    className="border-border text-foreground bg-transparent"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Patient Detail Modal */}
      <Dialog
        open={!!selectedPatient}
        onOpenChange={() => setSelectedPatient(null)}
      >
        <DialogContent className="max-w-2xl bg-card border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-card-foreground flex items-center justify-between">
              <span>Patient Details</span>
            </DialogTitle>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl">
                <Avatar className="w-20 h-20 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                    {selectedPatient.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-card-foreground">
                    {selectedPatient.name}
                  </h3>
                  <p className="text-muted-foreground">
                    User ID: {selectedPatient.userId}
                  </p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    <Badge className="bg-primary text-primary-foreground">
                      {selectedPatient.age} yrs
                    </Badge>
                    <Badge className="bg-primary text-primary-foreground">
                      {selectedPatient.gender}
                    </Badge>
                    <Badge className="bg-primary text-primary-foreground">
                      {selectedPatient.bloodGroup}
                    </Badge>
                    <Badge className={consentStatusConfig[selectedPatient.consentStatus].color}>
                      {consentStatusConfig[selectedPatient.consentStatus].label}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Allergies Alert */}
              {selectedPatient.allergies.length > 0 && (
                <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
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
              {selectedPatient.currentMedications.length > 0 && (
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="font-semibold text-card-foreground mb-2">Current Medications</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPatient.currentMedications.map((med, idx) => (
                      <Badge key={idx} variant="outline" className="border-border text-muted-foreground">
                        {med}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium text-card-foreground">
                      {selectedPatient.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-card-foreground text-sm truncate">
                      {selectedPatient.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg sm:col-span-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="font-medium text-card-foreground">
                      {selectedPatient.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Medical Info */}
              <div>
                <h4 className="font-semibold text-card-foreground mb-3">
                  Medical Information
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <Droplets className="w-5 h-5 mx-auto text-accent mb-1" />
                    <p className="text-xs text-muted-foreground">Blood Group</p>
                    <p className="font-semibold text-card-foreground">
                      {selectedPatient.bloodGroup}
                    </p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <Ruler className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">Height</p>
                    <p className="font-semibold text-card-foreground">
                      {selectedPatient.height}
                    </p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <Weight className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">Weight</p>
                    <p className="font-semibold text-card-foreground">
                      {selectedPatient.weight}
                    </p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <Calendar className="w-5 h-5 mx-auto text-primary mb-1" />
                    <p className="text-xs text-muted-foreground">DOB</p>
                    <p className="font-semibold text-card-foreground">
                      {selectedPatient.dob}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                {selectedPatient.consentStatus === "active" ? (
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                    Start Consultation
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      setSelectedPatient(null);
                      handleRequestAccess(selectedPatient);
                    }}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Request Record Access
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="flex-1 border-border text-foreground bg-transparent"
                >
                  View History
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Request Access Dialog */}
      <Dialog
        open={showRequestAccessDialog}
        onOpenChange={() => {
          setShowRequestAccessDialog(false);
          setAccessRequestPatient(null);
          setAccessJustification("");
          setAccessType("");
        }}
      >
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">
              Request Patient Record Access
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Submit a request to access patient medical records. The patient will be notified and must approve the request.
            </DialogDescription>
          </DialogHeader>
          {accessRequestPatient && (
            <div className="space-y-4">
              {/* Patient Info */}
              <div className="p-4 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {accessRequestPatient.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-card-foreground">{accessRequestPatient.name}</p>
                    <p className="text-sm text-muted-foreground">{accessRequestPatient.userId}</p>
                  </div>
                </div>
              </div>

              {/* Access Type */}
              <div className="space-y-2">
                <Label className="text-card-foreground">Access Type Required</Label>
                <Select value={accessType} onValueChange={setAccessType}>
                  <SelectTrigger className="bg-secondary border-border text-foreground">
                    <SelectValue placeholder="Select access type" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="full">Full Medical Records</SelectItem>
                    <SelectItem value="lab">Lab Reports Only</SelectItem>
                    <SelectItem value="prescriptions">Prescription History</SelectItem>
                    <SelectItem value="imaging">Imaging Reports</SelectItem>
                    <SelectItem value="summary">Medical Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Justification */}
              <div className="space-y-2">
                <Label className="text-card-foreground">Clinical Justification</Label>
                <Textarea
                  placeholder="Please provide a detailed justification for requesting access to this patient's records..."
                  value={accessJustification}
                  onChange={(e) => setAccessJustification(e.target.value)}
                  className="bg-secondary border-border text-foreground min-h-24"
                />
                <p className="text-xs text-muted-foreground">
                  This justification will be reviewed and logged for compliance purposes.
                </p>
              </div>

              {/* Urgency Note */}
              <div className="p-3 bg-warning/10 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-warning">Important Notice</p>
                    <p className="text-muted-foreground">
                      For emergency situations requiring immediate access, use the Emergency Break-Glass feature in Medical Records.
                    </p>
                  </div>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowRequestAccessDialog(false);
                    setAccessRequestPatient(null);
                  }}
                  className="border-border text-foreground bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmitAccessRequest}
                  disabled={!accessType || !accessJustification.trim()}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Submit Request
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* QR Scanner Dialog */}
      <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
        <DialogContent className="max-w-sm bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Scan Patient QR Code</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Position the patient's QR code within the scanner frame
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-square bg-secondary rounded-xl flex items-center justify-center border-2 border-dashed border-border">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 mx-auto border-4 border-primary rounded-xl flex items-center justify-center animate-pulse">
                  <QrCode className="w-12 h-12 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Scanning...</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowQRScanner(false)}
                className="flex-1 border-border text-foreground bg-transparent"
              >
                Cancel
              </Button>
              <Button onClick={handleQRScan} className="flex-1 bg-primary text-primary-foreground">
                Simulate Scan
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
