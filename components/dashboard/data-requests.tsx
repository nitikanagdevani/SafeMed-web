"use client";

import React from "react"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Search,
  Shield,
  Building2,
  MapPin,
  User,
  Phone,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

type RequestStatus = "pending" | "approved" | "rejected";

interface DataRequest {
  id: number;
  hospitalName: string;
  address: string;
  phone: string;
  owner: string;
  patientName: string;
  patientId: string;
  requestDate: string;
  requestType: string;
  status: RequestStatus;
  reason?: string;
}

const requestsData: DataRequest[] = [
  {
    id: 1,
    hospitalName: "Vedanta Hospital",
    address: "83712 George Street, Mumbai 72445-8748",
    phone: "+91 22 1234 5678",
    owner: "Jackie Pfannerstill",
    patientName: "Ruchita Sharma",
    patientId: "USER12345",
    requestDate: "05 Jul 2025",
    requestType: "Medical Records Access",
    status: "pending",
    reason: "Required for emergency treatment reference",
  },
  {
    id: 2,
    hospitalName: "City General Hospital",
    address: "456 Main Road, Delhi 110001",
    phone: "+91 11 2345 6789",
    owner: "Dr. Rajesh Kumar",
    patientName: "Amit Patel",
    patientId: "USER12346",
    requestDate: "04 Jul 2025",
    requestType: "Lab Reports",
    status: "pending",
    reason: "Second opinion for diagnosis",
  },
  {
    id: 3,
    hospitalName: "Apollo Clinic",
    address: "789 Park Avenue, Bangalore 560001",
    phone: "+91 80 3456 7890",
    owner: "Dr. Priya Nair",
    patientName: "Priya Verma",
    patientId: "USER12347",
    requestDate: "03 Jul 2025",
    requestType: "Full Medical History",
    status: "approved",
    reason: "Patient transfer and continued care",
  },
  {
    id: 4,
    hospitalName: "Max Healthcare",
    address: "321 Health Street, Chennai 600001",
    phone: "+91 44 4567 8901",
    owner: "Dr. Arun Menon",
    patientName: "Rahul Kumar",
    patientId: "USER12348",
    requestDate: "02 Jul 2025",
    requestType: "Prescription History",
    status: "rejected",
    reason: "Insurance verification",
  },
  {
    id: 5,
    hospitalName: "Fortis Hospital",
    address: "654 Medical Complex, Pune 411001",
    phone: "+91 20 5678 9012",
    owner: "Dr. Sneha Deshmukh",
    patientName: "Sneha Gupta",
    patientId: "USER12349",
    requestDate: "01 Jul 2025",
    requestType: "Vaccination Records",
    status: "pending",
    reason: "Travel documentation",
  },
];

const statusConfig: Record<
  RequestStatus,
  { color: string; icon: React.ElementType; label: string }
> = {
  pending: { color: "bg-warning/10 text-warning", icon: Clock, label: "Pending" },
  approved: {
    color: "bg-success/10 text-success",
    icon: CheckCircle2,
    label: "Approved",
  },
  rejected: {
    color: "bg-destructive/10 text-destructive",
    icon: XCircle,
    label: "Rejected",
  },
};

export function DataRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<DataRequest | null>(
    null
  );
  const [confirmAction, setConfirmAction] = useState<
    "approve" | "reject" | null
  >(null);

  const filteredRequests = requestsData.filter(
    (request) =>
      request.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingCount = requestsData.filter((r) => r.status === "pending").length;

  const handleAction = (action: "approve" | "reject") => {
    // In real app, this would make API call
    console.log(`${action} request:`, selectedRequest?.id);
    setConfirmAction(null);
    setSelectedRequest(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Data Access Requests
          </h1>
          <p className="text-muted-foreground mt-1">
            Review and manage hospital data access requests
          </p>
        </div>
        <Badge className="bg-accent/10 text-accent border-0 text-sm px-4 py-2 w-fit">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {pendingCount} Pending Requests
        </Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by Hospital Name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-card border-border text-foreground"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {pendingCount}
              </p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {requestsData.filter((r) => r.status === "approved").length}
              </p>
              <p className="text-sm text-muted-foreground">Approved</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
              <XCircle className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {requestsData.filter((r) => r.status === "rejected").length}
              </p>
              <p className="text-sm text-muted-foreground">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => {
          const StatusIcon = statusConfig[request.status].icon;
          return (
            <Card
              key={request.id}
              className="border-border bg-card hover:shadow-md transition-shadow"
            >
              <CardContent className="p-5">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Hospital Info */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Building2 className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-card-foreground">
                          {request.hospitalName}
                        </h3>
                        <Badge className={statusConfig[request.status].color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig[request.status].label}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{request.address}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 flex-wrap">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <User className="w-3 h-3" />
                          <span>{request.owner}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{request.requestDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Request Details */}
                  <div className="lg:text-right space-y-2">
                    <Badge
                      variant="outline"
                      className="border-border text-muted-foreground"
                    >
                      {request.requestType}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      Patient: <span className="text-card-foreground">{request.patientName}</span>
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 lg:ml-4">
                    {request.status === "pending" ? (
                      <>
                        <Button
                          onClick={() => setSelectedRequest(request)}
                          variant="outline"
                          size="sm"
                          className="border-border text-foreground"
                        >
                          Review
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={() => setSelectedRequest(request)}
                        variant="ghost"
                        size="sm"
                        className="text-primary"
                      >
                        View Details
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Review Modal */}
      <Dialog
        open={!!selectedRequest && !confirmAction}
        onOpenChange={() => setSelectedRequest(null)}
      >
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">
              {selectedRequest?.status === "pending"
                ? "Confirm Approve Request?"
                : "Request Details"}
            </DialogTitle>
            {selectedRequest?.status === "pending" && (
              <DialogDescription className="text-muted-foreground">
                This will approve the hospital request for medical data access.
              </DialogDescription>
            )}
          </DialogHeader>
          {selectedRequest && (
            <div className="space-y-4">
              {/* Hospital Info Card */}
              <div className="p-4 bg-secondary rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">HOSPITAL NAME</p>
                  <Badge className={statusConfig[selectedRequest.status].color}>
                    {statusConfig[selectedRequest.status].label}
                  </Badge>
                </div>
                <p className="font-semibold text-card-foreground text-lg">
                  {selectedRequest.hospitalName}
                </p>

                <div>
                  <p className="text-xs text-muted-foreground">ADDRESS</p>
                  <p className="text-card-foreground">{selectedRequest.address}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">OWNER</p>
                  <p className="text-card-foreground">{selectedRequest.owner}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">PHONE</p>
                  <p className="text-card-foreground">{selectedRequest.phone}</p>
                </div>
              </div>

              {/* Patient & Request Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">PATIENT</p>
                  <p className="font-medium text-card-foreground">
                    {selectedRequest.patientName}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {selectedRequest.patientId}
                  </p>
                </div>
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">REQUEST TYPE</p>
                  <p className="font-medium text-card-foreground">
                    {selectedRequest.requestType}
                  </p>
                </div>
              </div>

              {selectedRequest.reason && (
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">REASON</p>
                  <p className="text-card-foreground">{selectedRequest.reason}</p>
                </div>
              )}

              {/* Actions for pending requests */}
              {selectedRequest.status === "pending" && (
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button
                    onClick={() => setConfirmAction("reject")}
                    variant="outline"
                    className="border-destructive text-destructive hover:bg-destructive/10"
                  >
                    Reject
                  </Button>
                  <Button
                    onClick={() => setConfirmAction("approve")}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Approve
                  </Button>
                </DialogFooter>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Modal */}
      <Dialog open={!!confirmAction} onOpenChange={() => setConfirmAction(null)}>
        <DialogContent className="max-w-sm bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">
              {confirmAction === "approve" ? "Confirm Approval" : "Confirm Rejection"}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {confirmAction === "approve"
                ? "Are you sure you want to approve this data access request? The hospital will be granted access to the patient's medical records."
                : "Are you sure you want to reject this request? The hospital will be notified of the rejection."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmAction(null)}
              className="border-border text-foreground"
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleAction(confirmAction!)}
              className={
                confirmAction === "approve"
                  ? "bg-success text-success-foreground hover:bg-success/90"
                  : "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              }
            >
              {confirmAction === "approve" ? "Approve" : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
