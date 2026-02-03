"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { Progress } from "@/components/ui/progress";
import {
  Search,
  Plus,
  Users,
  Calendar,
  Clock,
  Star,
  Award,
  FileText,
  Building2,
  GraduationCap,
  Briefcase,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Edit,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  specialization?: string;
  email: string;
  phone: string;
  credentials: string[];
  licenseNumber: string;
  licenseExpiry: string;
  joinDate: string;
  status: "active" | "on-leave" | "inactive";
  performance: {
    patientsServed: number;
    rating: number;
    attendance: number;
  };
  schedule: {
    [key: string]: { start: string; end: string } | null;
  };
}

const staffData: StaffMember[] = [
  {
    id: "DOC001",
    name: "Dr. Anya Sharma",
    role: "Senior Physician",
    department: "General Medicine",
    specialization: "Internal Medicine",
    email: "anya.sharma@medicare.com",
    phone: "+91 98765 43210",
    credentials: ["MBBS", "MD", "FACP"],
    licenseNumber: "MCI-123456",
    licenseExpiry: "2026-12-31",
    joinDate: "2020-03-15",
    status: "active",
    performance: {
      patientsServed: 1250,
      rating: 4.8,
      attendance: 98,
    },
    schedule: {
      Mon: { start: "09:00", end: "17:00" },
      Tue: { start: "09:00", end: "17:00" },
      Wed: { start: "09:00", end: "13:00" },
      Thu: { start: "09:00", end: "17:00" },
      Fri: { start: "09:00", end: "17:00" },
      Sat: null,
      Sun: null,
    },
  },
  {
    id: "DOC002",
    name: "Dr. Rajesh Kumar",
    role: "Consultant",
    department: "Cardiology",
    specialization: "Interventional Cardiology",
    email: "rajesh.kumar@medicare.com",
    phone: "+91 98765 43211",
    credentials: ["MBBS", "DM Cardiology", "FSCAI"],
    licenseNumber: "MCI-123457",
    licenseExpiry: "2025-08-15",
    joinDate: "2019-06-01",
    status: "active",
    performance: {
      patientsServed: 980,
      rating: 4.9,
      attendance: 95,
    },
    schedule: {
      Mon: { start: "10:00", end: "18:00" },
      Tue: { start: "10:00", end: "18:00" },
      Wed: { start: "10:00", end: "18:00" },
      Thu: null,
      Fri: { start: "10:00", end: "18:00" },
      Sat: { start: "10:00", end: "14:00" },
      Sun: null,
    },
  },
  {
    id: "NUR001",
    name: "Priya Nair",
    role: "Head Nurse",
    department: "ICU",
    email: "priya.nair@medicare.com",
    phone: "+91 98765 43212",
    credentials: ["BSc Nursing", "ICU Certification"],
    licenseNumber: "INC-789012",
    licenseExpiry: "2025-06-30",
    joinDate: "2018-01-10",
    status: "active",
    performance: {
      patientsServed: 2100,
      rating: 4.7,
      attendance: 99,
    },
    schedule: {
      Mon: { start: "07:00", end: "15:00" },
      Tue: { start: "07:00", end: "15:00" },
      Wed: { start: "07:00", end: "15:00" },
      Thu: { start: "07:00", end: "15:00" },
      Fri: { start: "07:00", end: "15:00" },
      Sat: null,
      Sun: null,
    },
  },
  {
    id: "DOC003",
    name: "Dr. Meera Patel",
    role: "Resident",
    department: "Pediatrics",
    specialization: "General Pediatrics",
    email: "meera.patel@medicare.com",
    phone: "+91 98765 43213",
    credentials: ["MBBS", "DCH"],
    licenseNumber: "MCI-123458",
    licenseExpiry: "2026-03-20",
    joinDate: "2022-07-01",
    status: "on-leave",
    performance: {
      patientsServed: 450,
      rating: 4.6,
      attendance: 92,
    },
    schedule: {
      Mon: { start: "08:00", end: "16:00" },
      Tue: { start: "08:00", end: "16:00" },
      Wed: { start: "08:00", end: "16:00" },
      Thu: { start: "08:00", end: "16:00" },
      Fri: { start: "08:00", end: "16:00" },
      Sat: null,
      Sun: null,
    },
  },
  {
    id: "TEC001",
    name: "Amit Verma",
    role: "Lab Technician",
    department: "Pathology",
    email: "amit.verma@medicare.com",
    phone: "+91 98765 43214",
    credentials: ["DMLT", "Advanced Lab Certification"],
    licenseNumber: "CLTB-456789",
    licenseExpiry: "2025-12-31",
    joinDate: "2021-02-15",
    status: "active",
    performance: {
      patientsServed: 3200,
      rating: 4.5,
      attendance: 97,
    },
    schedule: {
      Mon: { start: "06:00", end: "14:00" },
      Tue: { start: "06:00", end: "14:00" },
      Wed: { start: "06:00", end: "14:00" },
      Thu: { start: "06:00", end: "14:00" },
      Fri: { start: "06:00", end: "14:00" },
      Sat: { start: "06:00", end: "12:00" },
      Sun: null,
    },
  },
];

// Institution Profile Data
const institutionData = {
  name: "MediCare General Hospital",
  type: "Multi-Specialty Hospital",
  accreditation: ["NABH", "NABL", "JCI"],
  registrationNumber: "HOSP-MH-2010-12345",
  establishedYear: 2010,
  address: "123 Healthcare Boulevard, Mumbai, Maharashtra 400001",
  phone: "+91 22 1234 5678",
  email: "info@medicare.com",
  website: "www.medicare.com",
  totalBeds: 250,
  icuBeds: 30,
  operatingRooms: 8,
  departments: [
    "General Medicine",
    "Cardiology",
    "Pediatrics",
    "Orthopedics",
    "Neurology",
    "Oncology",
    "Gynecology",
    "Emergency",
  ],
  services: [
    "24/7 Emergency",
    "Diagnostic Imaging",
    "Laboratory Services",
    "Pharmacy",
    "Blood Bank",
    "Physiotherapy",
    "Ambulance",
    "Telemedicine",
  ],
  infrastructure: {
    ctScanners: 2,
    mriMachines: 1,
    xrayUnits: 4,
    ultrasoundMachines: 6,
    ventilators: 25,
    ambulances: 5,
  },
};

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function StaffManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [showAddStaffDialog, setShowAddStaffDialog] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");

  const filteredStaff = staffData.filter((staff) => {
    const matchesSearch =
      staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      staff.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment =
      departmentFilter === "all" || staff.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const statusColors = {
    active: "bg-success/10 text-success",
    "on-leave": "bg-warning/10 text-warning",
    inactive: "bg-muted text-muted-foreground",
  };

  const isLicenseExpiringSoon = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const monthsUntilExpiry = (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30);
    return monthsUntilExpiry <= 3;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Staff & Institution Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage staff credentials, schedules, and institutional profile
          </p>
        </div>
        <Button
          onClick={() => setShowAddStaffDialog(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Staff Member
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="staff" className="w-full">
        <TabsList className="w-full justify-start bg-secondary border border-border p-1 h-auto flex-wrap">
          <TabsTrigger value="staff" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="w-4 h-4 mr-2" />
            Staff Directory
          </TabsTrigger>
          <TabsTrigger value="schedule" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Calendar className="w-4 h-4 mr-2" />
            Schedules
          </TabsTrigger>
          <TabsTrigger value="institution" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Building2 className="w-4 h-4 mr-2" />
            Institution Profile
          </TabsTrigger>
          <TabsTrigger value="credentials" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Award className="w-4 h-4 mr-2" />
            Credentials
          </TabsTrigger>
        </TabsList>

        {/* Staff Directory Tab */}
        <TabsContent value="staff" className="mt-4 space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search staff by name, ID, or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border text-foreground"
              />
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-card border-border text-foreground">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Departments</SelectItem>
                {institutionData.departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">{staffData.length}</p>
                  <p className="text-sm text-muted-foreground">Total Staff</p>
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
                    {staffData.filter((s) => s.status === "active").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Active</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">
                    {staffData.filter((s) => s.status === "on-leave").length}
                  </p>
                  <p className="text-sm text-muted-foreground">On Leave</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Star className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-card-foreground">4.7</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredStaff.map((staff) => (
              <Card key={staff.id} className="border-border bg-card hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-14 h-14 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                          {staff.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-card-foreground">{staff.name}</h3>
                        <p className="text-sm text-muted-foreground">{staff.id}</p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-border">
                        <DropdownMenuItem className="text-foreground">View Profile</DropdownMenuItem>
                        <DropdownMenuItem className="text-foreground">Edit Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-foreground">View Schedule</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge className={statusColors[staff.status]}>{staff.status}</Badge>
                      <Badge variant="outline" className="border-border text-muted-foreground">
                        {staff.role}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Briefcase className="w-4 h-4" />
                      <span>{staff.department}</span>
                    </div>

                    {staff.specialization && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GraduationCap className="w-4 h-4" />
                        <span>{staff.specialization}</span>
                      </div>
                    )}

                    {/* Performance */}
                    <div className="p-3 bg-secondary rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">Performance</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-accent fill-accent" />
                          <span className="text-sm font-medium text-card-foreground">
                            {staff.performance.rating}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-muted-foreground">Patients</p>
                          <p className="font-medium text-card-foreground">
                            {staff.performance.patientsServed}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Attendance</p>
                          <p className="font-medium text-card-foreground">
                            {staff.performance.attendance}%
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => setSelectedStaff(staff)}
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="mt-4">
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-card-foreground">Weekly Schedule</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <span className="text-sm font-medium text-card-foreground">July 6 - 12, 2025</span>
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground w-48">
                        Staff Member
                      </th>
                      {weekDays.map((day) => (
                        <th key={day} className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {staffData.map((staff) => (
                      <tr key={staff.id} className="border-b border-border last:border-0">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                {staff.name.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-card-foreground">{staff.name}</p>
                              <p className="text-xs text-muted-foreground">{staff.role}</p>
                            </div>
                          </div>
                        </td>
                        {weekDays.map((day) => (
                          <td key={day} className="py-3 px-2 text-center">
                            {staff.schedule[day] ? (
                              <div className="inline-flex flex-col items-center px-2 py-1 bg-primary/10 rounded text-xs">
                                <span className="text-primary font-medium">
                                  {staff.schedule[day]?.start}
                                </span>
                                <span className="text-muted-foreground">to</span>
                                <span className="text-primary font-medium">
                                  {staff.schedule[day]?.end}
                                </span>
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">Off</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Institution Profile Tab */}
        <TabsContent value="institution" className="mt-4 space-y-4">
          {/* Institution Header */}
          <Card className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-primary flex items-center justify-center">
                    <Building2 className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-card-foreground">{institutionData.name}</h2>
                    <p className="text-muted-foreground">{institutionData.type}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {institutionData.accreditation.map((acc) => (
                        <Badge key={acc} className="bg-success/10 text-success border-0">
                          {acc} Accredited
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="border-border text-foreground bg-transparent">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Institution Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Contact & Location */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-card-foreground">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium text-card-foreground">{institutionData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-card-foreground">{institutionData.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-secondary rounded-lg">
                  <Building2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="font-medium text-card-foreground">{institutionData.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Infrastructure */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-card-foreground">Infrastructure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-primary">{institutionData.totalBeds}</p>
                    <p className="text-sm text-muted-foreground">Total Beds</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-accent">{institutionData.icuBeds}</p>
                    <p className="text-sm text-muted-foreground">ICU Beds</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-success">{institutionData.operatingRooms}</p>
                    <p className="text-sm text-muted-foreground">Operating Rooms</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-warning">{institutionData.infrastructure.ventilators}</p>
                    <p className="text-sm text-muted-foreground">Ventilators</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Departments */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-card-foreground">Departments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {institutionData.departments.map((dept) => (
                    <Badge key={dept} variant="outline" className="border-border text-muted-foreground">
                      {dept}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg text-card-foreground">Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {institutionData.services.map((service) => (
                    <Badge key={service} className="bg-primary/10 text-primary border-0">
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Credentials Tab */}
        <TabsContent value="credentials" className="mt-4">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg text-card-foreground">Staff Credentials & Licenses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffData.map((staff) => (
                  <div key={staff.id} className="p-4 bg-secondary rounded-lg">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {staff.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-card-foreground">{staff.name}</p>
                          <p className="text-sm text-muted-foreground">{staff.role} - {staff.department}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {staff.credentials.map((cred) => (
                          <Badge key={cred} className="bg-primary/10 text-primary border-0">
                            {cred}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">License: </span>
                          <span className="font-medium text-card-foreground">{staff.licenseNumber}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-muted-foreground">Expires: </span>
                          <span className={`font-medium ${isLicenseExpiringSoon(staff.licenseExpiry) ? "text-destructive" : "text-card-foreground"}`}>
                            {staff.licenseExpiry}
                          </span>
                          {isLicenseExpiringSoon(staff.licenseExpiry) && (
                            <AlertCircle className="w-4 h-4 text-destructive ml-1" />
                          )}
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-border text-foreground bg-transparent">
                        <FileText className="w-4 h-4 mr-2" />
                        View Documents
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Staff Detail Dialog */}
      <Dialog open={!!selectedStaff} onOpenChange={() => setSelectedStaff(null)}>
        <DialogContent className="max-w-2xl bg-card border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Staff Profile</DialogTitle>
          </DialogHeader>
          {selectedStaff && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl">
                <Avatar className="w-20 h-20 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                    {selectedStaff.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-bold text-card-foreground">{selectedStaff.name}</h3>
                  <p className="text-muted-foreground">{selectedStaff.role}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge className={statusColors[selectedStaff.status]}>{selectedStaff.status}</Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      {selectedStaff.department}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="font-medium text-card-foreground text-sm">{selectedStaff.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium text-card-foreground">{selectedStaff.phone}</p>
                  </div>
                </div>
              </div>

              {/* Credentials */}
              <div>
                <h4 className="font-semibold text-card-foreground mb-2">Credentials</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStaff.credentials.map((cred) => (
                    <Badge key={cred} className="bg-primary/10 text-primary border-0">
                      {cred}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Performance */}
              <div>
                <h4 className="font-semibold text-card-foreground mb-2">Performance Metrics</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-primary">
                      {selectedStaff.performance.patientsServed}
                    </p>
                    <p className="text-xs text-muted-foreground">Patients Served</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="w-5 h-5 text-accent fill-accent" />
                      <p className="text-2xl font-bold text-accent">
                        {selectedStaff.performance.rating}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                  <div className="p-3 bg-secondary rounded-lg text-center">
                    <p className="text-2xl font-bold text-success">
                      {selectedStaff.performance.attendance}%
                    </p>
                    <p className="text-xs text-muted-foreground">Attendance</p>
                  </div>
                </div>
              </div>

              {/* License Info */}
              <div className="p-4 bg-secondary rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">License Number</p>
                    <p className="font-medium text-card-foreground">{selectedStaff.licenseNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Expires</p>
                    <p className={`font-medium ${isLicenseExpiringSoon(selectedStaff.licenseExpiry) ? "text-destructive" : "text-card-foreground"}`}>
                      {selectedStaff.licenseExpiry}
                    </p>
                  </div>
                </div>
                {isLicenseExpiringSoon(selectedStaff.licenseExpiry) && (
                  <div className="mt-2 p-2 bg-destructive/10 rounded flex items-center gap-2 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4" />
                    License expiring soon - renewal required
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Staff Dialog */}
      <Dialog open={showAddStaffDialog} onOpenChange={setShowAddStaffDialog}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Add New Staff Member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-card-foreground">Full Name</Label>
                <Input placeholder="Dr. John Doe" className="bg-secondary border-border text-foreground" />
              </div>
              <div className="space-y-2">
                <Label className="text-card-foreground">Role</Label>
                <Select>
                  <SelectTrigger className="bg-secondary border-border text-foreground">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="physician">Physician</SelectItem>
                    <SelectItem value="consultant">Consultant</SelectItem>
                    <SelectItem value="resident">Resident</SelectItem>
                    <SelectItem value="nurse">Nurse</SelectItem>
                    <SelectItem value="technician">Technician</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">Department</Label>
              <Select>
                <SelectTrigger className="bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {institutionData.departments.map((dept) => (
                    <SelectItem key={dept} value={dept.toLowerCase()}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-card-foreground">Email</Label>
                <Input type="email" placeholder="email@medicare.com" className="bg-secondary border-border text-foreground" />
              </div>
              <div className="space-y-2">
                <Label className="text-card-foreground">Phone</Label>
                <Input placeholder="+91 98765 43210" className="bg-secondary border-border text-foreground" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-card-foreground">License Number</Label>
              <Input placeholder="MCI-123456" className="bg-secondary border-border text-foreground" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowAddStaffDialog(false)}
              className="border-border text-foreground bg-transparent"
            >
              Cancel
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Add Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
