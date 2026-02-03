"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  Search,
  Plus,
  Clock,
  Calendar,
  Video,
  MapPin,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AppointmentStatus = "scheduled" | "completed" | "cancelled" | "ongoing";

interface Appointment {
  id: number;
  patientName: string;
  patientId: string;
  time: string;
  date: string;
  type: "checkup" | "follow-up" | "consultation" | "emergency";
  mode: "in-person" | "video";
  status: AppointmentStatus;
  notes?: string;
}

const appointmentsData: Appointment[] = [
  {
    id: 1,
    patientName: "Ruchita Sharma",
    patientId: "USER12345",
    time: "09:00 AM",
    date: "05 Jul 2025",
    type: "follow-up",
    mode: "in-person",
    status: "completed",
    notes: "Migraine follow-up",
  },
  {
    id: 2,
    patientName: "Amit Patel",
    patientId: "USER12346",
    time: "10:30 AM",
    date: "05 Jul 2025",
    type: "consultation",
    mode: "video",
    status: "ongoing",
    notes: "Blood pressure review",
  },
  {
    id: 3,
    patientName: "Priya Verma",
    patientId: "USER12347",
    time: "11:45 AM",
    date: "05 Jul 2025",
    type: "checkup",
    mode: "in-person",
    status: "scheduled",
  },
  {
    id: 4,
    patientName: "Rahul Kumar",
    patientId: "USER12348",
    time: "02:00 PM",
    date: "05 Jul 2025",
    type: "follow-up",
    mode: "in-person",
    status: "scheduled",
  },
  {
    id: 5,
    patientName: "Sneha Gupta",
    patientId: "USER12349",
    time: "03:30 PM",
    date: "05 Jul 2025",
    type: "consultation",
    mode: "video",
    status: "scheduled",
  },
  {
    id: 6,
    patientName: "Vikram Singh",
    patientId: "USER12350",
    time: "04:45 PM",
    date: "05 Jul 2025",
    type: "emergency",
    mode: "in-person",
    status: "cancelled",
    notes: "Patient cancelled",
  },
];

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const currentWeek = [
  { day: "Sun", date: 6, hasAppointments: false },
  { day: "Mon", date: 7, hasAppointments: true },
  { day: "Tue", date: 8, hasAppointments: true },
  { day: "Wed", date: 9, hasAppointments: false },
  { day: "Thu", date: 10, hasAppointments: true },
  { day: "Fri", date: 11, hasAppointments: true },
  { day: "Sat", date: 12, hasAppointments: false },
];

const statusColors: Record<AppointmentStatus, string> = {
  scheduled: "bg-primary/10 text-primary",
  completed: "bg-success/10 text-success",
  cancelled: "bg-destructive/10 text-destructive",
  ongoing: "bg-accent/10 text-accent",
};

const typeColors: Record<Appointment["type"], string> = {
  checkup: "bg-primary",
  "follow-up": "bg-success",
  consultation: "bg-accent",
  emergency: "bg-destructive",
};

export function Appointments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedDate, setSelectedDate] = useState(5);

  const filteredAppointments = appointmentsData.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.patientId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Appointments
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your consultation schedule
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Calendar Week View */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              July 2025
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {currentWeek.map((day) => (
              <button
                key={day.day}
                type="button"
                onClick={() => setSelectedDate(day.date)}
                className={`p-3 rounded-xl text-center transition-all ${
                  selectedDate === day.date
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80 text-card-foreground"
                }`}
              >
                <p className="text-xs font-medium opacity-70">{day.day}</p>
                <p className="text-lg font-bold">{day.date}</p>
                {day.hasAppointments && selectedDate !== day.date && (
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mx-auto mt-1" />
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search appointments..."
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
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="ongoing">Ongoing</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Appointments List */}
      <div className="space-y-3">
        {filteredAppointments.map((apt) => (
          <Card
            key={apt.id}
            className="border-border bg-card hover:shadow-md transition-shadow"
          >
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Time Indicator */}
                <div className="flex sm:flex-col items-center gap-2 sm:gap-1 sm:w-20">
                  <div
                    className={`w-3 h-3 rounded-full ${typeColors[apt.type]}`}
                  />
                  <span className="text-sm font-semibold text-card-foreground">
                    {apt.time}
                  </span>
                </div>

                {/* Patient Info */}
                <div className="flex items-center gap-3 flex-1">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {apt.patientName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-card-foreground truncate">
                      {apt.patientName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {apt.patientId}
                    </p>
                    {apt.notes && (
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {apt.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={statusColors[apt.status]}
                  >
                    {apt.status}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground"
                  >
                    {apt.mode === "video" ? (
                      <Video className="w-3 h-3 mr-1" />
                    ) : (
                      <MapPin className="w-3 h-3 mr-1" />
                    )}
                    {apt.mode}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground capitalize"
                  >
                    {apt.type}
                  </Badge>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:ml-auto">
                  {apt.status === "scheduled" && (
                    <Button
                      size="sm"
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Start
                    </Button>
                  )}
                  {apt.status === "ongoing" && (
                    <Button
                      size="sm"
                      className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Join
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="bg-card border-border"
                    >
                      <DropdownMenuItem className="text-foreground">
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-foreground">
                        Reschedule
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Cancel
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-card-foreground mb-2">
              No appointments found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
