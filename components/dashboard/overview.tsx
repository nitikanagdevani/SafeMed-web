"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  Calendar,
  Clock,
  TrendingUp,
  ArrowRight,
  Activity,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const statsData = [
  {
    title: "Total Patients",
    value: "1,234",
    change: "+12%",
    icon: Users,
    color: "bg-primary",
  },
  {
    title: "Appointments Today",
    value: "18",
    change: "+3",
    icon: Calendar,
    color: "bg-accent",
  },
  {
    title: "Pending Requests",
    value: "7",
    change: "-2",
    icon: Clock,
    color: "bg-warning",
  },
  {
    title: "Consultations",
    value: "156",
    change: "+8%",
    icon: Activity,
    color: "bg-success",
  },
];

const chartData = [
  { name: "Mon", patients: 45, consultations: 32 },
  { name: "Tue", patients: 52, consultations: 41 },
  { name: "Wed", patients: 48, consultations: 38 },
  { name: "Thu", patients: 61, consultations: 52 },
  { name: "Fri", patients: 55, consultations: 45 },
  { name: "Sat", patients: 38, consultations: 28 },
  { name: "Sun", patients: 25, consultations: 18 },
];

const todaysAppointments = [
  {
    id: 1,
    name: "Ruchita Sharma",
    time: "09:00 AM",
    type: "Follow-up",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Amit Patel",
    time: "10:30 AM",
    type: "New Patient",
    avatar: "AP",
  },
  {
    id: 3,
    name: "Priya Verma",
    time: "11:45 AM",
    type: "Consultation",
    avatar: "PV",
  },
  {
    id: 4,
    name: "Rahul Kumar",
    time: "02:00 PM",
    type: "Checkup",
    avatar: "RK",
  },
  {
    id: 5,
    name: "Sneha Gupta",
    time: "03:30 PM",
    type: "Follow-up",
    avatar: "SG",
  },
];

const recentPatients = [
  {
    id: 1,
    name: "Ruchita Sharma",
    age: 30,
    gender: "Female",
    lastVisit: "05 Jul 2025",
    condition: "Migraine",
  },
  {
    id: 2,
    name: "Amit Patel",
    age: 45,
    gender: "Male",
    lastVisit: "04 Jul 2025",
    condition: "Hypertension",
  },
  {
    id: 3,
    name: "Priya Verma",
    age: 28,
    gender: "Female",
    lastVisit: "03 Jul 2025",
    condition: "Diabetes",
  },
];

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Welcome back, Dr. Sharma
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your patients today.
          </p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
          <Calendar className="w-4 h-4 mr-2" />
          View Schedule
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat) => (
          <Card key={stat.title} className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <Badge
                  variant="secondary"
                  className="bg-secondary text-secondary-foreground text-xs"
                >
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-card-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              Weekly Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="colorPatients"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="oklch(0.35 0.08 170)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="oklch(0.35 0.08 170)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient
                    id="colorConsultations"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="oklch(0.65 0.15 25)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="oklch(0.65 0.15 25)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border"
                />
                <XAxis dataKey="name" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(1 0 0)",
                    border: "1px solid oklch(0.9 0.01 180)",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="patients"
                  stroke="oklch(0.35 0.08 170)"
                  fillOpacity={1}
                  fill="url(#colorPatients)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="consultations"
                  stroke="oklch(0.65 0.15 25)"
                  fillOpacity={1}
                  fill="url(#colorConsultations)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Patients</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="text-sm text-muted-foreground">
                  Consultations
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-card-foreground">
                Today&apos;s Schedule
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <Avatar className="w-10 h-10">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                    {apt.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-card-foreground truncate">
                    {apt.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{apt.type}</p>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs border-border text-muted-foreground"
                >
                  {apt.time}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-card-foreground">
              Recent Patients
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary/80"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Patient
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Age
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    Gender
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">
                    Last Visit
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Condition
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentPatients.map((patient) => (
                  <tr
                    key={patient.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9">
                          <AvatarFallback className="bg-primary/10 text-primary text-sm">
                            {patient.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-card-foreground text-sm">
                          {patient.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {patient.age} yrs
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground hidden sm:table-cell">
                      {patient.gender}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">
                      {patient.lastVisit}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant="secondary"
                        className="bg-secondary text-secondary-foreground text-xs"
                      >
                        {patient.condition}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80"
                      >
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
