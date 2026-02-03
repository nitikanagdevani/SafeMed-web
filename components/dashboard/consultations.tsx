"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  FileText,
  Clock,
  ChevronRight,
  Stethoscope,
  Pill,
  AlertCircle,
  Paperclip,
  Building,
  Calendar,
} from "lucide-react";

interface Consultation {
  id: number;
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  hospital: string;
  type: string;
  reasonForVisit: string;
  diagnosis: string;
  additionalNotes: string;
  prescriptions: string[];
  attachments: string[];
}

const consultationsData: Consultation[] = [
  {
    id: 1,
    patientName: "Ruchita Sharma",
    patientId: "USER12345",
    date: "05 July 2025",
    time: "10:30 AM",
    hospital: "General Hospital",
    type: "General Checkup",
    reasonForVisit: "Ongoing tiredness and periodic throbbing headaches",
    diagnosis: "Indicative of migraine episodes aggravated by exhaustion",
    additionalNotes:
      "Maintain a regular sleep schedule. If symptoms persist or worsen, follow-up required",
    prescriptions: ["Paracetamol 500mg", "Vitamin B Complex"],
    attachments: ["blood_report.pdf", "mri_scan.pdf"],
  },
  {
    id: 2,
    patientName: "Amit Patel",
    patientId: "USER12346",
    date: "04 July 2025",
    time: "02:15 PM",
    hospital: "City Medical Center",
    type: "Follow-up",
    reasonForVisit: "Blood pressure monitoring and medication review",
    diagnosis: "Hypertension - Stage 1, well controlled with current medication",
    additionalNotes:
      "Continue current medication. Reduce sodium intake. Schedule next follow-up in 2 weeks",
    prescriptions: ["Amlodipine 5mg", "Aspirin 75mg"],
    attachments: ["bp_log.pdf"],
  },
  {
    id: 3,
    patientName: "Priya Verma",
    patientId: "USER12347",
    date: "03 July 2025",
    time: "11:00 AM",
    hospital: "Apollo Clinic",
    type: "Consultation",
    reasonForVisit: "High blood sugar levels and frequent urination",
    diagnosis: "Type 2 Diabetes Mellitus",
    additionalNotes:
      "Start medication immediately. Dietary modifications recommended. Regular glucose monitoring required",
    prescriptions: ["Metformin 500mg", "Glimepiride 1mg"],
    attachments: ["glucose_test.pdf", "hba1c_report.pdf"],
  },
  {
    id: 4,
    patientName: "Rahul Kumar",
    patientId: "USER12348",
    date: "02 July 2025",
    time: "04:30 PM",
    hospital: "Spine Care Center",
    type: "Specialist Consultation",
    reasonForVisit: "Lower back pain radiating to left leg",
    diagnosis: "Lumbar disc herniation L4-L5",
    additionalNotes:
      "Physiotherapy recommended 3 times per week. Avoid heavy lifting. MRI follow-up in 6 weeks",
    prescriptions: ["Ibuprofen 400mg", "Muscle Relaxant"],
    attachments: ["mri_lumbar.pdf", "xray_spine.pdf"],
  },
];

export function Consultations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConsultation, setSelectedConsultation] =
    useState<Consultation | null>(null);

  const filteredConsultations = consultationsData.filter(
    (consultation) =>
      consultation.patientName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      consultation.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultation.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Consultations
          </h1>
          <p className="text-muted-foreground mt-1">
            View and manage patient consultation records
          </p>
        </div>
        <Badge className="bg-primary/10 text-primary border-0 text-sm px-4 py-2 w-fit">
          <FileText className="w-4 h-4 mr-2" />
          {consultationsData.length} Total Records
        </Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search consultations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-card border-border text-foreground"
        />
      </div>

      {/* Consultations Timeline */}
      <div className="space-y-4">
        {filteredConsultations.map((consultation) => (
          <Card
            key={consultation.id}
            className="border-border bg-card hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedConsultation(consultation)}
          >
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Timeline Indicator */}
                <div className="flex sm:flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                        <Calendar className="w-4 h-4" />
                        <span>{consultation.date}</span>
                        <Clock className="w-4 h-4 ml-2" />
                        <span>{consultation.time}</span>
                      </div>
                      <h3 className="font-semibold text-lg text-card-foreground">
                        {consultation.patientName}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Building className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {consultation.hospital}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground w-fit"
                    >
                      {consultation.type}
                    </Badge>
                  </div>

                  <div className="mt-3 p-3 bg-secondary rounded-lg">
                    <p className="text-sm font-medium text-card-foreground">
                      Diagnosis
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {consultation.diagnosis}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {consultation.prescriptions.length > 0 && (
                        <Badge
                          variant="outline"
                          className="border-border text-muted-foreground"
                        >
                          <Pill className="w-3 h-3 mr-1" />
                          {consultation.prescriptions.length} Prescriptions
                        </Badge>
                      )}
                      {consultation.attachments.length > 0 && (
                        <Badge
                          variant="outline"
                          className="border-border text-muted-foreground"
                        >
                          <Paperclip className="w-3 h-3 mr-1" />
                          {consultation.attachments.length} Attachments
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Consultation Detail Modal (Visit Summary Style) */}
      <Dialog
        open={!!selectedConsultation}
        onOpenChange={() => setSelectedConsultation(null)}
      >
        <DialogContent className="max-w-2xl bg-card border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">
              Visit Summary
            </DialogTitle>
          </DialogHeader>
          {selectedConsultation && (
            <div className="space-y-6">
              {/* Doctor/Patient Info */}
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl">
                <Avatar className="w-14 h-14 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
                    {selectedConsultation.patientName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-lg text-card-foreground">
                    {selectedConsultation.patientName}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedConsultation.hospital}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedConsultation.date}
                  </p>
                </div>
              </div>

              {/* Reason for Visit */}
              <div>
                <h4 className="font-semibold text-card-foreground flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-accent" />
                  Reason for Visit
                </h4>
                <p className="text-muted-foreground">
                  {selectedConsultation.reasonForVisit}
                </p>
              </div>

              {/* Diagnosis */}
              <div>
                <h4 className="font-semibold text-card-foreground flex items-center gap-2 mb-2">
                  <Stethoscope className="w-4 h-4 text-primary" />
                  Diagnosis
                </h4>
                <p className="text-muted-foreground">
                  {selectedConsultation.diagnosis}
                </p>
              </div>

              {/* Additional Notes */}
              <div>
                <h4 className="font-semibold text-card-foreground flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4 text-primary" />
                  Additional Notes
                </h4>
                <p className="text-muted-foreground">
                  {selectedConsultation.additionalNotes}
                </p>
              </div>

              {/* Prescriptions */}
              {selectedConsultation.prescriptions.length > 0 && (
                <div>
                  <h4 className="font-semibold text-card-foreground flex items-center gap-2 mb-2">
                    <Pill className="w-4 h-4 text-accent" />
                    Prescriptions
                  </h4>
                  <div className="space-y-2">
                    {selectedConsultation.prescriptions.map((prescription, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-secondary rounded-lg"
                      >
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                          <Pill className="w-4 h-4 text-accent" />
                        </div>
                        <span className="text-card-foreground">{prescription}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Attachments */}
              {selectedConsultation.attachments.length > 0 && (
                <div>
                  <h4 className="font-semibold text-card-foreground flex items-center gap-2 mb-2">
                    <Paperclip className="w-4 h-4 text-primary" />
                    Attachments
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedConsultation.attachments.map((attachment, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="justify-start border-border text-foreground bg-transparent"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        {attachment}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                  Edit Consultation
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-border text-foreground bg-transparent"
                >
                  Download Summary
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
