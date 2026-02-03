"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  Printer,
  Filter,
  BarChart3,
  PieChart,
  LineChart,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart as RePieChart,
  Pie,
  Cell,
  LineChart as ReLineChart,
  Line,
} from "recharts";

const monthlyStats = [
  { month: "Jan", patients: 245, revenue: 245000, consultations: 312 },
  { month: "Feb", patients: 268, revenue: 268000, consultations: 345 },
  { month: "Mar", patients: 295, revenue: 295000, consultations: 378 },
  { month: "Apr", patients: 312, revenue: 312000, consultations: 402 },
  { month: "May", patients: 340, revenue: 340000, consultations: 445 },
  { month: "Jun", patients: 365, revenue: 365000, consultations: 478 },
  { month: "Jul", patients: 380, revenue: 380000, consultations: 512 },
];

const patientDemographics = [
  { name: "0-18", value: 15, color: "oklch(0.55 0.15 145)" },
  { name: "19-35", value: 30, color: "oklch(0.35 0.08 170)" },
  { name: "36-50", value: 25, color: "oklch(0.65 0.15 25)" },
  { name: "51-65", value: 20, color: "oklch(0.75 0.15 85)" },
  { name: "65+", value: 10, color: "oklch(0.6 0.12 300)" },
];

const departmentStats = [
  { department: "General Medicine", patients: 450, revenue: 125000 },
  { department: "Cardiology", patients: 280, revenue: 95000 },
  { department: "Orthopedics", patients: 220, revenue: 85000 },
  { department: "Pediatrics", patients: 180, revenue: 45000 },
  { department: "Neurology", patients: 120, revenue: 30000 },
];

const diagnosisDistribution = [
  { name: "Hypertension", count: 180 },
  { name: "Diabetes", count: 145 },
  { name: "Respiratory", count: 120 },
  { name: "Cardiac", count: 95 },
  { name: "Orthopedic", count: 80 },
  { name: "Neurological", count: 65 },
  { name: "Other", count: 115 },
];

const reportTypes = [
  {
    id: "patient-summary",
    title: "Patient Summary Report",
    description: "Comprehensive overview of patient visits and demographics",
    icon: Users,
    color: "bg-primary/10 text-primary",
  },
  {
    id: "financial",
    title: "Financial Report",
    description: "Revenue, billing, and insurance reconciliation details",
    icon: DollarSign,
    color: "bg-success/10 text-success",
  },
  {
    id: "clinical",
    title: "Clinical Report",
    description: "Diagnoses, treatments, and clinical outcomes",
    icon: Activity,
    color: "bg-accent/10 text-accent",
  },
  {
    id: "staff-performance",
    title: "Staff Performance Report",
    description: "Staff productivity, attendance, and patient ratings",
    icon: TrendingUp,
    color: "bg-warning/10 text-warning",
  },
];

export function Reports() {
  const [dateRange, setDateRange] = useState("month");
  const [department, setDepartment] = useState("all");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground mt-1">
            Generate and view comprehensive reports
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-border text-foreground bg-transparent">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2 flex-1">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filters:</span>
            </div>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-full sm:w-40 bg-secondary border-border text-foreground">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger className="w-full sm:w-48 bg-secondary border-border text-foreground">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="general">General Medicine</SelectItem>
                <SelectItem value="cardiology">Cardiology</SelectItem>
                <SelectItem value="orthopedics">Orthopedics</SelectItem>
                <SelectItem value="pediatrics">Pediatrics</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Quick Report Generation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((report) => (
          <Card key={report.id} className="border-border bg-card hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-5">
              <div className={`w-12 h-12 rounded-xl ${report.color} flex items-center justify-center mb-4`}>
                <report.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-card-foreground mb-1">{report.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
              <Button variant="outline" size="sm" className="w-full border-border text-foreground bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Generate
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <Badge className="bg-success/10 text-success border-0">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8%
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-card-foreground">1,234</p>
              <p className="text-sm text-muted-foreground">Total Patients</p>
            </div>
          </CardContent>
        </Card>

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
              <p className="text-3xl font-bold text-card-foreground">Rs.3.8L</p>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Activity className="w-6 h-6 text-accent" />
              </div>
              <Badge className="bg-success/10 text-success border-0">
                <TrendingUp className="w-3 h-3 mr-1" />
                +5%
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-card-foreground">512</p>
              <p className="text-sm text-muted-foreground">Consultations</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-warning" />
              </div>
              <Badge className="bg-warning/10 text-warning border-0">
                Pending
              </Badge>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-card-foreground">18</p>
              <p className="text-sm text-muted-foreground">Pending Reports</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg text-card-foreground flex items-center gap-2">
              <LineChart className="w-5 h-5 text-primary" />
              Monthly Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <ReLineChart data={monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(1 0 0)",
                    border: "1px solid oklch(0.9 0.01 180)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="patients"
                  stroke="oklch(0.35 0.08 170)"
                  strokeWidth={2}
                  dot={{ fill: "oklch(0.35 0.08 170)" }}
                  name="Patients"
                />
                <Line
                  type="monotone"
                  dataKey="consultations"
                  stroke="oklch(0.65 0.15 25)"
                  strokeWidth={2}
                  dot={{ fill: "oklch(0.65 0.15 25)" }}
                  name="Consultations"
                />
              </ReLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Patient Demographics */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg text-card-foreground flex items-center gap-2">
              <PieChart className="w-5 h-5 text-accent" />
              Patient Age Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <RePieChart>
                <Pie
                  data={patientDemographics}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {patientDemographics.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(1 0 0)",
                    border: "1px solid oklch(0.9 0.01 180)",
                    borderRadius: "8px",
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department Performance */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-card-foreground flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-success" />
            Department Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentStats}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="department" className="text-muted-foreground" />
              <YAxis yAxisId="left" className="text-muted-foreground" />
              <YAxis yAxisId="right" orientation="right" className="text-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(1 0 0)",
                  border: "1px solid oklch(0.9 0.01 180)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="patients" fill="oklch(0.35 0.08 170)" name="Patients" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="right" dataKey="revenue" fill="oklch(0.65 0.15 25)" name="Revenue (Rs.)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Diagnosis Distribution */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-card-foreground">Top Diagnoses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {diagnosisDistribution.map((diagnosis, idx) => (
              <div key={diagnosis.name} className="flex items-center gap-4">
                <span className="w-24 text-sm text-muted-foreground truncate">{diagnosis.name}</span>
                <div className="flex-1 h-4 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${(diagnosis.count / 180) * 100}%` }}
                  />
                </div>
                <span className="w-12 text-sm font-medium text-card-foreground text-right">
                  {diagnosis.count}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
