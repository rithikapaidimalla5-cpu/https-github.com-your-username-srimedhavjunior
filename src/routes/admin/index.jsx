import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  TrendingUp,
  GraduationCap,
  MapPin,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { inquiryService } from "@/lib/supabase";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/admin/")({
  beforeLoad: () => {
    throw redirect({ to: "/admin/inquiries" });
  },
  component: DashboardOverview,
});
const COURSE_COLORS = {
  MPC: "#3B82F6", // Blue
  BiPC: "#10B981", // Emerald
  CEC: "#F59E0B", // Amber
  MEC: "#8B5CF6", // Purple
  "ACE Programme": "#EC4899", // Pink
};
function DashboardOverview() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchDashboardData = async () => {
    try {
      const list = await inquiryService.getInquiries();
      setInquiries(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDashboardData();
    // Listen for storage events (e.g. from local submission)
    const syncOnStorage = () => fetchDashboardData();
    window.addEventListener("storage", syncOnStorage);
    return () => window.removeEventListener("storage", syncOnStorage);
  }, []);
  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#1B293F] border-t-transparent" />
          <p className="text-sm font-medium text-slate-500">Loading admissions analytics...</p>
        </div>
      </div>
    );
  }
  // ============================================================================
  // METRICS CALCULATIONS
  // ============================================================================
  const todayStr = new Date().toISOString().split("T")[0];
  const totalInquiries = inquiries.length;
  const todaysInquiries = inquiries.filter((i) => i.created_at.split("T")[0] === todayStr).length;
  const visitsRequested = inquiries.filter((i) => i.campus_visit_requested).length;
  const visitsCompleted = inquiries.filter(
    (i) =>
      i.status === "Campus Visit Completed" ||
      i.status === "Admission Interested" ||
      i.status === "Admission Confirmed" ||
      i.status === "Admission Completed",
  ).length;
  const pendingFollowups = inquiries.filter(
    (i) => i.follow_up_date && !i.follow_up_completed,
  ).length;
  const admissionsCompleted = inquiries.filter((i) => i.status === "Admission Completed").length;
  // ============================================================================
  // GRAPH DATA PROCESSING
  // ============================================================================
  // 1. Daily Trend (Last 7 Days)
  const getDailyTrendData = () => {
    const dataMap = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      dataMap[dateStr] = 0;
    }
    inquiries.forEach((inq) => {
      const dateStr = inq.created_at.split("T")[0];
      if (dataMap[dateStr] !== undefined) {
        dataMap[dateStr]++;
      }
    });
    return Object.entries(dataMap).map(([date, count]) => {
      const formattedDate = new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      return { date: formattedDate, Inquiries: count };
    });
  };
  // 2. Monthly Trend (Current Year)
  const getMonthlyTrendData = () => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const currentYear = new Date().getFullYear();
    const dataMap = {};
    months.forEach((m) => {
      dataMap[m] = 0;
    });
    inquiries.forEach((inq) => {
      const date = new Date(inq.created_at);
      if (date.getFullYear() === currentYear) {
        const monthName = months[date.getMonth()];
        dataMap[monthName]++;
      }
    });
    return months.map((m) => ({ month: m, Inquiries: dataMap[m] }));
  };
  // 3. Course wise distribution
  const getCourseWiseData = () => {
    const counts = {};
    inquiries.forEach((inq) => {
      const course = inq.preferred_course || "Unspecified";
      counts[course] = (counts[course] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: COURSE_COLORS[name] || "#64748B",
    }));
  };
  // 4. Conversions Funnel Calculations
  const conversionStages = [
    { name: "Total Inquiries", count: totalInquiries, percentage: 100 },
    {
      name: "Contacted",
      count: inquiries.filter((i) => i.status !== "New Inquiry").length,
      percentage: 0,
    },
    { name: "Campus Visit Done", count: visitsCompleted, percentage: 0 },
    {
      name: "Admission Confirmed/Done",
      count: inquiries.filter(
        (i) => i.status === "Admission Confirmed" || i.status === "Admission Completed",
      ).length,
      percentage: 0,
    },
  ];
  // Calculate percentages dynamically
  if (totalInquiries > 0) {
    conversionStages[1].percentage = Math.round((conversionStages[1].count / totalInquiries) * 100);
    conversionStages[2].percentage = Math.round((conversionStages[2].count / totalInquiries) * 100);
    conversionStages[3].percentage = Math.round((conversionStages[3].count / totalInquiries) * 100);
  }
  const dailyData = getDailyTrendData();
  const monthlyData = getMonthlyTrendData();
  const courseData = getCourseWiseData();
  // Summary Card Config
  const statCards = [
    {
      title: "Total Inquiries",
      value: totalInquiries,
      description: "Lifetime submissions",
      icon: Users,
      color: "text-[#1B293F] bg-slate-100",
    },
    {
      title: "Today's Inquiries",
      value: todaysInquiries,
      description: "Submissions received today",
      icon: Sparkles,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      badge: todaysInquiries > 0 ? `+${todaysInquiries} new` : null,
    },
    {
      title: "Campus Visits",
      value: `${visitsCompleted}/${visitsRequested}`,
      description: "Visits completed / requested",
      icon: MapPin,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Pending Follow-ups",
      value: pendingFollowups,
      description: "Counselor follow-ups due",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      badge: pendingFollowups > 0 ? "Action required" : null,
    },
    {
      title: "Admissions Completed",
      value: admissionsCompleted,
      description: "Fully finalized admissions",
      icon: GraduationCap,
      color: "text-purple-600 bg-purple-50 border-purple-100",
    },
  ];
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Upper header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold font-sans tracking-tight text-slate-900 md:text-3xl">
            Welcome Back, Counselor
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time visual stats, metrics funnel, and inquiry flows for Sri Medha V Admissions.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/inquiries">
            <Button className="bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl h-11 px-5 font-semibold text-sm shadow-soft">
              Manage Inquiries
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* 5 KPI Metric Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => (
          <Card
            key={card.title}
            className="border-slate-200/60 shadow-soft hover:shadow-elevated transition-all duration-300 rounded-2xl overflow-hidden bg-white"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl shrink-0 ${card.color}`}>
                <card.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">{card.value}</div>
              <p className="text-[11px] text-slate-400 mt-1">{card.description}</p>
              {card.badge && (
                <div className="mt-2.5">
                  <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-700">
                    {card.badge}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Row of Charts */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Daily Inquiry Trend (Area Chart) */}
        <Card className="md:col-span-2 border-slate-200/60 shadow-soft rounded-2xl bg-white overflow-hidden">
          <CardHeader className="border-b border-slate-100/80 bg-slate-50/50 px-6 py-4">
            <CardTitle className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#1B293F]" />
              Daily Inquiry Trend
            </CardTitle>
            <CardDescription className="text-xs">
              Daily volume of new registrations submitted over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[280px] w-full">
              {totalInquiries === 0 ? (
                <EmptyChartState />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1B293F" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#1B293F" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="date" stroke="#94A3B8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1B293F",
                        borderRadius: "12px",
                        border: "none",
                      }}
                      labelStyle={{ color: "#E2E8F0", fontWeight: "bold", fontSize: "11px" }}
                      itemStyle={{ color: "#FFFFFF", fontSize: "12px" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="Inquiries"
                      stroke="#1B293F"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorInquiries)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Course-wise Distribution (Pie Chart) */}
        <Card className="border-slate-200/60 shadow-soft rounded-2xl bg-white overflow-hidden">
          <CardHeader className="border-b border-slate-100/80 bg-slate-50/50 px-6 py-4">
            <CardTitle className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#1B293F]" />
              Course-wise Distribution
            </CardTitle>
            <CardDescription className="text-xs">
              Breakdown of student preferences by academic course.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[280px] w-full flex flex-col justify-between">
              {courseData.length === 0 ? (
                <EmptyChartState />
              ) : (
                <>
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={courseData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {courseData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0F172A",
                            borderRadius: "8px",
                            border: "none",
                            color: "#FFFFFF",
                            fontSize: "11px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-y-2 gap-x-1 border-t border-slate-100 pt-3">
                    {courseData.map((item) => (
                      <div key={item.name} className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span
                          className="text-[10px] font-medium text-slate-600 truncate uppercase"
                          title={item.name}
                        >
                          {item.name}:{" "}
                          <span className="font-bold text-slate-900">{item.value}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Monthly Trend (Bar Chart) */}
        <Card className="border-slate-200/60 shadow-soft rounded-2xl bg-white overflow-hidden">
          <CardHeader className="border-b border-slate-100/80 bg-slate-50/50 px-6 py-4">
            <CardTitle className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#1B293F]" />
              Monthly Inquiry Trend
            </CardTitle>
            <CardDescription className="text-xs">
              Aggregate number of registrations mapped by month.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[250px] w-full">
              {totalInquiries === 0 ? (
                <EmptyChartState />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={monthlyData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={10} tickLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1B293F",
                        borderRadius: "12px",
                        border: "none",
                      }}
                      labelStyle={{ color: "#E2E8F0", fontWeight: "bold", fontSize: "11px" }}
                      itemStyle={{ color: "#FFFFFF", fontSize: "12px" }}
                    />
                    <Bar dataKey="Inquiries" fill="#1B293F" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Funnel Conversion Rates */}
        <Card className="border-slate-200/60 shadow-soft rounded-2xl bg-white overflow-hidden">
          <CardHeader className="border-b border-slate-100/80 bg-slate-50/50 px-6 py-4">
            <CardTitle className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#1B293F]" />
              Admissions Conversion Funnel
            </CardTitle>
            <CardDescription className="text-xs">
              Visual pipeline showing students progressing through the registration workflow.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {totalInquiries === 0 ? (
              <EmptyChartState />
            ) : (
              <div className="space-y-4">
                {conversionStages.map((stage, idx) => (
                  <div key={stage.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">{stage.name}</span>
                      <span className="text-slate-500 font-medium">
                        {stage.count} ({stage.percentage}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1B293F] transition-all duration-500 rounded-full"
                        style={{
                          width: `${stage.percentage}%`,
                          opacity: 1 - idx * 0.2, // lighter opacity for lower stages
                        }}
                      />
                    </div>
                  </div>
                ))}

                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 mt-6">
                  <h4 className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
                    Key Performance Indicators
                  </h4>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div>
                      <div className="text-[10px] font-medium text-slate-400 uppercase">
                        Campus Visit Rate
                      </div>
                      <div className="text-lg font-bold text-slate-800">
                        {totalInquiries > 0
                          ? Math.round((visitsCompleted / totalInquiries) * 100)
                          : 0}
                        %
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-medium text-slate-400 uppercase">
                        Enrollment Rate
                      </div>
                      <div className="text-lg font-bold text-slate-800">
                        {totalInquiries > 0
                          ? Math.round((admissionsCompleted / totalInquiries) * 100)
                          : 0}
                        %
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
function EmptyChartState() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200">
      <Users className="h-8 w-8 text-slate-300 mb-2" />
      <h3 className="text-xs font-semibold text-slate-600">No submissions recorded</h3>
      <p className="text-[10px] text-slate-400 max-w-[180px] mt-1 leading-normal">
        Data will populate here once inquiries are submitted through the main site.
      </p>
    </div>
  );
}
