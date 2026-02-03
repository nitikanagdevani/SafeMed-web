"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  DollarSign,
  CreditCard,
  FileText,
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Building2,
  User,
  Calendar,
  Receipt,
  ArrowRight,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
  BarChart,
} from "recharts";

type InvoiceStatus = "paid" | "pending" | "overdue" | "cancelled";
type ClaimStatus = "approved" | "pending" | "rejected" | "processing";

interface Invoice {
  id: string;
  patientName: string;
  patientId: string;
  date: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  services: string[];
  insuranceProvider?: string;
  insuranceClaim?: number;
  patientPayable: number;
}

interface InsuranceClaim {
  id: string;
  patientName: string;
  patientId: string;
  provider: string;
  policyNumber: string;
  claimAmount: number;
  approvedAmount?: number;
  submissionDate: string;
  status: ClaimStatus;
  services: string[];
}

const invoicesData: Invoice[] = [
  {
    id: "INV-2025-001",
    patientName: "Ruchita Sharma",
    patientId: "USER12345",
    date: "05 Jul 2025",
    dueDate: "20 Jul 2025",
    amount: 5500,
    status: "pending",
    services: ["General Consultation", "Blood Test", "MRI Scan"],
    insuranceProvider: "Star Health",
    insuranceClaim: 4000,
    patientPayable: 1500,
  },
  {
    id: "INV-2025-002",
    patientName: "Amit Patel",
    patientId: "USER12346",
    date: "04 Jul 2025",
    dueDate: "19 Jul 2025",
    amount: 3200,
    status: "paid",
    services: ["Cardiology Consultation", "ECG", "Blood Pressure Monitoring"],
    insuranceProvider: "ICICI Lombard",
    insuranceClaim: 2500,
    patientPayable: 700,
  },
  {
    id: "INV-2025-003",
    patientName: "Priya Verma",
    patientId: "USER12347",
    date: "03 Jul 2025",
    dueDate: "18 Jul 2025",
    amount: 8900,
    status: "overdue",
    services: ["Diabetes Consultation", "HbA1c Test", "Eye Examination", "Foot Care"],
    patientPayable: 8900,
  },
  {
    id: "INV-2025-004",
    patientName: "Rahul Kumar",
    patientId: "USER12348",
    date: "02 Jul 2025",
    dueDate: "17 Jul 2025",
    amount: 15000,
    status: "paid",
    services: ["Orthopedic Consultation", "X-Ray", "Physiotherapy (5 sessions)"],
    insuranceProvider: "Max Bupa",
    insuranceClaim: 12000,
    patientPayable: 3000,
  },
  {
    id: "INV-2025-005",
    patientName: "Sneha Gupta",
    patientId: "USER12349",
    date: "01 Jul 2025",
    dueDate: "16 Jul 2025",
    amount: 2800,
    status: "cancelled",
    services: ["General Checkup", "Blood Test"],
    patientPayable: 2800,
  },
];

const insuranceClaimsData: InsuranceClaim[] = [
  {
    id: "CLM-2025-001",
    patientName: "Ruchita Sharma",
    patientId: "USER12345",
    provider: "Star Health",
    policyNumber: "SH-2024-789456",
    claimAmount: 4000,
    submissionDate: "05 Jul 2025",
    status: "processing",
    services: ["General Consultation", "Blood Test", "MRI Scan"],
  },
  {
    id: "CLM-2025-002",
    patientName: "Amit Patel",
    patientId: "USER12346",
    provider: "ICICI Lombard",
    policyNumber: "IL-2023-456123",
    claimAmount: 2500,
    approvedAmount: 2500,
    submissionDate: "04 Jul 2025",
    status: "approved",
    services: ["Cardiology Consultation", "ECG"],
  },
  {
    id: "CLM-2025-003",
    patientName: "Rahul Kumar",
    patientId: "USER12348",
    provider: "Max Bupa",
    policyNumber: "MB-2024-321654",
    claimAmount: 12000,
    approvedAmount: 10500,
    submissionDate: "02 Jul 2025",
    status: "approved",
    services: ["Orthopedic Consultation", "X-Ray", "Physiotherapy"],
  },
  {
    id: "CLM-2025-004",
    patientName: "Vikram Singh",
    patientId: "USER12350",
    provider: "HDFC Ergo",
    policyNumber: "HE-2024-987321",
    claimAmount: 25000,
    submissionDate: "28 Jun 2025",
    status: "rejected",
    services: ["Cardiac Surgery Pre-op", "Angiography"],
  },
  {
    id: "CLM-2025-005",
    patientName: "Meera Desai",
    patientId: "USER12351",
    provider: "Bajaj Allianz",
    policyNumber: "BA-2024-654987",
    claimAmount: 8500,
    submissionDate: "25 Jun 2025",
    status: "pending",
    services: ["Gynecology Consultation", "Ultrasound", "Lab Tests"],
  },
];

const revenueData = [
  { month: "Jan", revenue: 245000, expenses: 180000 },
  { month: "Feb", revenue: 268000, expenses: 190000 },
  { month: "Mar", revenue: 295000, expenses: 195000 },
  { month: "Apr", revenue: 312000, expenses: 205000 },
  { month: "May", revenue: 340000, expenses: 215000 },
  { month: "Jun", revenue: 365000, expenses: 225000 },
  { month: "Jul", revenue: 380000, expenses: 230000 },
];

const departmentRevenue = [
  { name: "General Medicine", revenue: 125000 },
  { name: "Cardiology", revenue: 95000 },
  { name: "Orthopedics", revenue: 85000 },
  { name: "Pediatrics", revenue: 45000 },
  { name: "Neurology", revenue: 30000 },
];

const statusColors: Record<InvoiceStatus, string> = {
  paid: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  overdue: "bg-destructive/10 text-destructive",
  cancelled: "bg-muted text-muted-foreground",
};

const claimStatusColors: Record<ClaimStatus, string> = {
  approved: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  rejected: "bg-destructive/10 text-destructive",
  processing: "bg-primary/10 text-primary",
};

export function Billing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [showNewInvoiceDialog, setShowNewInvoiceDialog] = useState(false);

  const filteredInvoices = invoicesData.filter((invoice) => {
    const matchesSearch =
      invoice.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = invoicesData
    .filter((i) => i.status === "paid")
    .reduce((sum, i) => sum + i.amount, 0);

  const pendingAmount = invoicesData
    .filter((i) => i.status === "pending" || i.status === "overdue")
    .reduce((sum, i) => sum + i.amount, 0);

  const insuranceRecoverable = insuranceClaimsData
    .filter((c) => c.status === "pending" || c.status === "processing")
    .reduce((sum, c) => sum + c.claimAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Billing & Insurance
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage invoices, payments, and insurance claims
          </p>
        </div>
        <Button
          onClick={() => setShowNewInvoiceDialog(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
              <Badge className="bg-success/10 text-success border-0">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-card-foreground">
                Rs.{totalRevenue.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Total Revenue (Paid)</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <Badge className="bg-warning/10 text-warning border-0">
                {invoicesData.filter((i) => i.status === "pending").length} invoices
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-card-foreground">
                Rs.{pendingAmount.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Pending Amount</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <Badge className="bg-primary/10 text-primary border-0">
                {insuranceClaimsData.filter((c) => c.status === "processing" || c.status === "pending").length} claims
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-card-foreground">
                Rs.{insuranceRecoverable.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Insurance Recoverable</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <Badge className="bg-destructive/10 text-destructive border-0">
                Overdue
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-card-foreground">
                Rs.{invoicesData.filter((i) => i.status === "overdue").reduce((sum, i) => sum + i.amount, 0).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">Overdue Amount</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="invoices" className="w-full">
        <TabsList className="w-full justify-start bg-secondary border border-border p-1 h-auto flex-wrap">
          <TabsTrigger value="invoices" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Receipt className="w-4 h-4 mr-2" />
            Invoices
          </TabsTrigger>
          <TabsTrigger value="insurance" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Building2 className="w-4 h-4 mr-2" />
            Insurance Claims
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <TrendingUp className="w-4 h-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="mt-4 space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border text-foreground"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-card border-border text-foreground">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Invoices List */}
          <div className="space-y-3">
            {filteredInvoices.map((invoice) => (
              <Card key={invoice.id} className="border-border bg-card hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Invoice Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-card-foreground">{invoice.id}</h3>
                          <Badge className={statusColors[invoice.status]}>
                            {invoice.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <User className="w-3 h-3" />
                          <span>{invoice.patientName}</span>
                          <span className="text-muted-foreground/50">|</span>
                          <Calendar className="w-3 h-3" />
                          <span>{invoice.date}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {invoice.services.slice(0, 2).map((service, idx) => (
                            <Badge key={idx} variant="outline" className="border-border text-muted-foreground text-xs">
                              {service}
                            </Badge>
                          ))}
                          {invoice.services.length > 2 && (
                            <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                              +{invoice.services.length - 2} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Amount Details */}
                    <div className="lg:text-right space-y-1">
                      <p className="text-xl font-bold text-card-foreground">
                        Rs.{invoice.amount.toLocaleString()}
                      </p>
                      {invoice.insuranceProvider && (
                        <p className="text-sm text-muted-foreground">
                          Insurance: Rs.{invoice.insuranceClaim?.toLocaleString()}
                        </p>
                      )}
                      <p className="text-sm text-primary font-medium">
                        Patient Payable: Rs.{invoice.patientPayable.toLocaleString()}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => setSelectedInvoice(invoice)}
                        variant="outline"
                        size="sm"
                        className="border-border text-foreground bg-transparent"
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Insurance Claims Tab */}
        <TabsContent value="insurance" className="mt-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search claims..."
                className="pl-10 bg-card border-border text-foreground"
              />
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Submit New Claim
            </Button>
          </div>

          {/* Claims List */}
          <div className="space-y-3">
            {insuranceClaimsData.map((claim) => (
              <Card key={claim.id} className="border-border bg-card hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Claim Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-card-foreground">{claim.id}</h3>
                          <Badge className={claimStatusColors[claim.status]}>
                            {claim.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {claim.provider} - Policy: {claim.policyNumber}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <User className="w-3 h-3" />
                          <span>{claim.patientName}</span>
                          <span className="text-muted-foreground/50">|</span>
                          <Calendar className="w-3 h-3" />
                          <span>Submitted: {claim.submissionDate}</span>
                        </div>
                      </div>
                    </div>

                    {/* Amount Details */}
                    <div className="lg:text-right space-y-1">
                      <p className="text-lg font-bold text-card-foreground">
                        Claimed: Rs.{claim.claimAmount.toLocaleString()}
                      </p>
                      {claim.approvedAmount !== undefined && (
                        <p className={`text-sm font-medium ${claim.approvedAmount === claim.claimAmount ? "text-success" : "text-warning"}`}>
                          Approved: Rs.{claim.approvedAmount.toLocaleString()}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-border text-foreground bg-transparent"
                      >
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="mt-4 space-y-6">
          {/* Revenue Chart */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.35 0.08 170)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.35 0.08 170)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.65 0.15 25)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.65 0.15 25)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.9 0.01 180)",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`Rs.${value.toLocaleString()}`, '']}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="oklch(0.35 0.08 170)"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                    name="Revenue"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="oklch(0.65 0.15 25)"
                    fillOpacity={1}
                    fill="url(#colorExpenses)"
                    strokeWidth={2}
                    name="Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm text-muted-foreground">Expenses</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department Revenue */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">Revenue by Department</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={departmentRevenue} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
                  <XAxis type="number" className="text-muted-foreground" />
                  <YAxis dataKey="name" type="category" width={120} className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(1 0 0)",
                      border: "1px solid oklch(0.9 0.01 180)",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [`Rs.${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Bar dataKey="revenue" fill="oklch(0.35 0.08 170)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Invoice Detail Dialog */}
      <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Invoice Details</DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-4">
              <div className="p-4 bg-secondary rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg text-card-foreground">{selectedInvoice.id}</h3>
                  <Badge className={statusColors[selectedInvoice.status]}>
                    {selectedInvoice.status}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Patient</span>
                    <span className="text-card-foreground">{selectedInvoice.patientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="text-card-foreground">{selectedInvoice.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Due Date</span>
                    <span className="text-card-foreground">{selectedInvoice.dueDate}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-card-foreground mb-2">Services</h4>
                <div className="space-y-2">
                  {selectedInvoice.services.map((service, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-secondary rounded">
                      <span className="text-card-foreground">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-secondary rounded-xl">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="font-medium text-card-foreground">
                      Rs.{selectedInvoice.amount.toLocaleString()}
                    </span>
                  </div>
                  {selectedInvoice.insuranceProvider && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Insurance ({selectedInvoice.insuranceProvider})</span>
                        <span className="text-success">
                          - Rs.{selectedInvoice.insuranceClaim?.toLocaleString()}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-semibold text-card-foreground">Patient Payable</span>
                    <span className="font-bold text-primary">
                      Rs.{selectedInvoice.patientPayable.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {selectedInvoice.status === "pending" && (
                  <Button className="flex-1 bg-success text-success-foreground hover:bg-success/90">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Mark as Paid
                  </Button>
                )}
                <Button variant="outline" className="flex-1 border-border text-foreground bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* New Invoice Dialog */}
      <Dialog open={showNewInvoiceDialog} onOpenChange={setShowNewInvoiceDialog}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Create New Invoice</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-card-foreground">Patient</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="user1">Ruchita Sharma (USER12345)</SelectItem>
                  <SelectItem value="user2">Amit Patel (USER12346)</SelectItem>
                  <SelectItem value="user3">Priya Verma (USER12347)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Services</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Select services" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="consultation">General Consultation - Rs.500</SelectItem>
                  <SelectItem value="blood">Blood Test - Rs.800</SelectItem>
                  <SelectItem value="xray">X-Ray - Rs.1200</SelectItem>
                  <SelectItem value="ecg">ECG - Rs.600</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-card-foreground">Amount</Label>
                <Input placeholder="Rs.0" className="bg-secondary border-border text-foreground" />
              </div>
              <div className="space-y-2">
                <Label className="text-card-foreground">Due Date</Label>
                <Input type="date" className="bg-secondary border-border text-foreground" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Insurance Provider (Optional)</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Select insurance" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="star">Star Health</SelectItem>
                  <SelectItem value="icici">ICICI Lombard</SelectItem>
                  <SelectItem value="max">Max Bupa</SelectItem>
                  <SelectItem value="hdfc">HDFC Ergo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowNewInvoiceDialog(false)}
              className="border-border text-foreground bg-transparent"
            >
              Cancel
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Create Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
