import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { inquiryService, isToday } from "@/lib/supabase";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
  Calendar,
  Mail,
  MessageSquare,
  FileSpreadsheet,
  FileDown,
  Printer,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Clock,
  Plus,
  Send,
  MessageCircle,
  AlertCircle,
  Users,
  Sparkles,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/admin/inquiries")({
  component: InquiriesManager,
});
// Badges config for Status
const STATUS_STYLES = {
  "New Inquiry": { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  Contacted: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  "Campus Visit Scheduled": {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
  },
  "Campus Visit Completed": {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
  },
  "Admission Interested": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  "Admission Confirmed": {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
  },
  "Admission Completed": { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" },
  Closed: { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200" },
};
const statusesList = [
  "New Inquiry",
  "Contacted",
  "Campus Visit Scheduled",
  "Campus Visit Completed",
  "Admission Interested",
  "Admission Confirmed",
  "Admission Completed",
  "Closed",
];
const coursesList = ["MPC", "BiPC", "CEC", "MEC", "ACE Programme"];
// Communication templates setup
const emailTemplates = {
  visit_confirm: {
    label: "Campus Visit Confirmation",
    subject: "Campus Visit Confirmation — Sri Medha V Junior College",
    body: (student) =>
      `Dear Parent/Student,\n\nWe are pleased to confirm your scheduled campus visit to Sri Medha V Junior College. Our academic counselors look forward to showing you around our campus and discussing how we shape disciplined minds for excellence in Intermediate education.\n\nDate: [Schedule Date]\nLocation: Sri Medha V Junior College main campus.\n\nShould you need any directions, please feel free to contact us.\n\nWarm regards,\nAdmissions Team\nSri Medha V Junior College`,
  },
  admission_info: {
    label: "Admission Information",
    subject: "Admissions Information & Prospectus — Sri Medha V Junior College",
    body: (student) =>
      `Dear Parent/Student,\n\nThank you for your inquiry about admissions at Sri Medha V Junior College. We offer premium coaching for Intermediate classes (MPC, BiPC, CEC, MEC) along with dedicated IIT-JEE, NEET, and our flagship ACE CA Programme.\n\nPlease visit our campus or reply to this email to schedule your counseling session.\n\nBest regards,\nAdmissions Counselor\nSri Medha V Junior College`,
  },
  follow_up: {
    label: "Follow-up Reminder",
    subject: "Following up on your Inquiry — Sri Medha V Junior College",
    body: (student) =>
      `Dear Parent/Student,\n\nWe recently received your inquiry regarding intermediate admissions. Our admissions counselor tried reaching out to discuss your options. We would love to address any questions you have about courses, hostel availability, or scholarships.\n\nPlease let us know a convenient time to speak.\n\nRegards,\nAdmissions Counselor\nSri Medha V Junior College`,
  },
};
const whatsappTemplates = {
  visit_invite: {
    label: "Campus Visit Invitation",
    text: (student) =>
      `Hello! We are delighted to invite you for a physical campus visit at Sri Medha V Junior College. Explore our premium facilities and meet our mentorship faculty. Reply to this message to confirm your slot.`,
  },
  admission_remind: {
    label: "Admission Reminder",
    text: (student) =>
      `Dear Parent, this is a friendly reminder from Sri Medha V Junior College regarding intermediate admissions. Limited seats are available for the upcoming academic year. Contact us today to secure your seat.`,
  },
  doc_remind: {
    label: "Document Reminder",
    text: (student) =>
      `Hello, please remember to carry the student's 10th standard scorecard/memorandum, transfer certificate, passport size photos, and Aadhar card during your visit to finalize the admission process. Thank you.`,
  },
  congrats: {
    label: "Congratulations Message",
    text: (student) =>
      `Congratulations! We are thrilled to welcome you to the Sri Medha V family. We are committed to nurturing your academic growth and building a disciplined foundation for your future career. See you on campus!`,
  },
};
function InquiriesManager() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  // Search and Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [visitFilter, setVisitFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all"); // all, today, week, month
  const [showFilters, setShowFilters] = useState(false);
  // Sorting
  const [sortBy, setSortBy] = useState("created_at");
  const [sortOrder, setSortOrder] = useState("desc");
  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 8;
  // Drawer fields
  const [newNote, setNewNote] = useState("");
  const [counselor, setCounselor] = useState("");
  const [emailField, setEmailField] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [isFollowUpCompleted, setIsFollowUpCompleted] = useState(false);
  const [isEditingMetadata, setIsEditingMetadata] = useState(false);
  // New Student Details Editing Fields
  const [editStudentName, setEditStudentName] = useState("");
  const [editParentName, setEditParentName] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editCourse, setEditCourse] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const [editVisitRequested, setEditVisitRequested] = useState(false);
  // Communication Dialog details
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [selectedEmailTemplate, setSelectedEmailTemplate] = useState("visit_confirm");
  const [editedEmailSubject, setEditedEmailSubject] = useState("");
  const [editedEmailBody, setEditedEmailBody] = useState("");
  const [showWhatsappDialog, setShowWhatsappDialog] = useState(false);
  const [selectedWhatsappTemplate, setSelectedWhatsappTemplate] = useState("visit_invite");
  const [editedWhatsappBody, setEditedWhatsappBody] = useState("");
  const fetchInquiries = async () => {
    try {
      const data = await inquiryService.getInquiries();
      setInquiries(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to refresh inquiries");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchInquiries();
    // Listen to storage events to sync submissions
    const syncOnStorage = () => fetchInquiries();
    window.addEventListener("storage", syncOnStorage);
    return () => window.removeEventListener("storage", syncOnStorage);
  }, []);
  // Listen to URL parameters to auto-open specific inquiries (from notifications)
  useEffect(() => {
    if (inquiries.length > 0) {
      const searchParams = new URLSearchParams(window.location.search);
      const queryId = searchParams.get("id");
      if (queryId) {
        const inq = inquiries.find((i) => i.id === queryId);
        if (inq) {
          setSelectedInquiry(inq);
          // clear query parameters to prevent re-opening on reload
          const newUrl = window.location.pathname;
          window.history.replaceState({}, document.title, newUrl);
        }
      }
    }
  }, [inquiries]);
  // Update form fields when drawer selected inquiry changes
  useEffect(() => {
    if (selectedInquiry) {
      setCounselor(selectedInquiry.assigned_counselor || "");
      setEmailField(selectedInquiry.email || "");
      setFollowUpDate(selectedInquiry.follow_up_date || "");
      setIsFollowUpCompleted(selectedInquiry.follow_up_completed || false);
      // Populate editable student details states
      setEditStudentName(selectedInquiry.student_name || "");
      setEditParentName(selectedInquiry.parent_name || "");
      setEditMobile(selectedInquiry.mobile_number || "");
      setEditCourse(selectedInquiry.preferred_course || "");
      setEditMessage(selectedInquiry.message || "");
      setEditVisitRequested(selectedInquiry.campus_visit_requested || false);
    }
  }, [selectedInquiry]);
  // Sync templates on template selection change
  useEffect(() => {
    if (selectedInquiry) {
      const tpl = emailTemplates[selectedEmailTemplate];
      setEditedEmailSubject(tpl.subject);
      setEditedEmailBody(tpl.body(selectedInquiry.student_name));
    }
  }, [selectedEmailTemplate, selectedInquiry]);
  useEffect(() => {
    if (selectedInquiry) {
      const tpl = whatsappTemplates[selectedWhatsappTemplate];
      setEditedWhatsappBody(tpl.text(selectedInquiry.student_name));
    }
  }, [selectedWhatsappTemplate, selectedInquiry]);
  const handleUpdateStatus = async (status) => {
    if (!selectedInquiry) return;
    try {
      const updated = await inquiryService.updateInquiry(selectedInquiry.id, { status });
      if (updated) {
        setSelectedInquiry(updated);
        setInquiries((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        toast.success(`Inquiry status updated to ${status}`);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
    }
  };
  const handleSaveMetadata = async () => {
    if (!selectedInquiry) return;
    try {
      const updated = await inquiryService.updateInquiry(selectedInquiry.id, {
        student_name: editStudentName.trim(),
        parent_name: editParentName.trim(),
        mobile_number: editMobile.trim(),
        preferred_course: editCourse,
        message: editMessage.trim(),
        campus_visit_requested: editVisitRequested,
        assigned_counselor: counselor,
        email: emailField.trim(),
        follow_up_date: followUpDate || undefined,
        follow_up_completed: isFollowUpCompleted,
      });
      if (updated) {
        setSelectedInquiry(updated);
        setInquiries((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        setIsEditingMetadata(false);
        toast.success("Inquiry information saved successfully");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to save changes");
    }
  };
  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!selectedInquiry || !newNote.trim()) return;
    try {
      const updated = await inquiryService.addNote(
        selectedInquiry.id,
        newNote,
        counselor || "Admin Counselor",
      );
      if (updated) {
        setSelectedInquiry(updated);
        setInquiries((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        setNewNote("");
        toast.success("Note added successfully");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to append note");
    }
  };
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };
  // ============================================================================
  // FILTERING, SORTING, SEARCHING LOGIC
  // ============================================================================
  const filteredInquiries = inquiries.filter((inq) => {
    // 1. Search Query
    const searchLower = search.toLowerCase().trim();
    if (searchLower) {
      const sName = inq.student_name.toLowerCase();
      const pName = inq.parent_name.toLowerCase();
      const mob = inq.mobile_number;
      if (
        !sName.includes(searchLower) &&
        !pName.includes(searchLower) &&
        !mob.includes(searchLower)
      ) {
        return false;
      }
    }
    // 2. Status Filter
    if (statusFilter !== "all" && inq.status !== statusFilter) return false;
    // 3. Course Filter
    if (courseFilter !== "all" && inq.preferred_course !== courseFilter) return false;
    // 4. Campus Visit Request
    if (visitFilter !== "all") {
      const req = visitFilter === "yes";
      if (inq.campus_visit_requested !== req) return false;
    }
    // 5. Date Range Filter
    if (dateFilter !== "all") {
      const date = new Date(inq.created_at);
      const now = new Date();
      if (dateFilter === "today") {
        const todayStr = now.toISOString().split("T")[0];
        if (inq.created_at.split("T")[0] !== todayStr) return false;
      } else if (dateFilter === "week") {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(now.getDate() - 7);
        if (date < oneWeekAgo) return false;
      } else if (dateFilter === "month") {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(now.getMonth() - 1);
        if (date < oneMonthAgo) return false;
      }
    }
    return true;
  });
  // Sort
  const sortedInquiries = [...filteredInquiries].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (aVal === undefined) aVal = "";
    if (bVal === undefined) bVal = "";
    if (typeof aVal === "string") {
      return sortOrder === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    } else if (typeof aVal === "boolean") {
      return sortOrder === "asc"
        ? (aVal ? 1 : 0) - (bVal ? 1 : 0)
        : (bVal ? 1 : 0) - (aVal ? 1 : 0);
    } else {
      // assumes array or other types, sort by string value
      return sortOrder === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    }
  });
  // Paginated data
  const totalPages = Math.ceil(sortedInquiries.length / pageSize) || 1;
  const paginatedInquiries = sortedInquiries.slice((page - 1) * pageSize, page * pageSize);
  // ============================================================================
  // EXPORT UTILITIES
  // ============================================================================
  const handleExportCSV = () => {
    const headers = [
      "Student Name",
      "Parent Name",
      "Mobile Number",
      "Email",
      "Preferred Course",
      "Status",
      "Campus Visit Requested",
      "Submitted At",
      "Notes Count",
      "Follow-up Date",
    ];
    const rows = filteredInquiries.map((inq) => [
      inq.student_name,
      inq.parent_name,
      inq.mobile_number,
      inq.email || "",
      inq.preferred_course,
      inq.status,
      inq.campus_visit_requested ? "Yes" : "No",
      inq.created_at,
      inq.notes?.length || 0,
      inq.follow_up_date || "",
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        headers.join(","),
        ...rows.map((e) => e.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(",")),
      ].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `srimedha_inquiries_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV export downloaded successfully.");
  };
  const handleExportExcel = () => {
    const headers = [
      "Student Name",
      "Parent Name",
      "Mobile Number",
      "Email",
      "Preferred Course",
      "Status",
      "Campus Visit Requested",
      "Submitted At",
      "Notes Count",
      "Follow-up Date",
    ];
    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8"></head>
      <body>
        <table border="1">
          <tr style="background-color: #1B293F; color: white; font-weight: bold;">
            ${headers.map((h) => `<th>${h}</th>`).join("")}
          </tr>
          ${filteredInquiries
            .map(
              (inq) => `
            <tr>
              <td>${inq.student_name}</td>
              <td>${inq.parent_name}</td>
              <td>${inq.mobile_number}</td>
              <td>${inq.email || ""}</td>
              <td>${inq.preferred_course}</td>
              <td>${inq.status}</td>
              <td>${inq.campus_visit_requested ? "Yes" : "No"}</td>
              <td>${inq.created_at}</td>
              <td>${inq.notes?.length || 0}</td>
              <td>${inq.follow_up_date || ""}</td>
            </tr>
          `,
            )
            .join("")}
        </table>
      </body>
      </html>
    `;
    const blob = new Blob([html], { type: "application/vnd.ms-excel" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `srimedha_inquiries_${new Date().toISOString().split("T")[0]}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Excel export downloaded successfully.");
  };
  const handleExportPDF = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
        <head>
          <title>Sri Medha V Admissions Inquiries Report</title>
          <style>
            body { font-family: system-ui, sans-serif; color: #1e293b; padding: 40px; }
            h1 { font-size: 24px; color: #1b293f; margin-bottom: 5px; }
            .meta { font-size: 12px; color: #64748b; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; font-size: 11px; }
            th { background-color: #1b293f; color: white; }
            tr:nth-child(even) { background-color: #f8fafc; }
          </style>
        </head>
        <body>
          <h1>Sri Medha V Junior College</h1>
          <div class="meta">Admissions Inquiries Report — Generated on ${new Date().toLocaleDateString()} (${filteredInquiries.length} records)</div>
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Parent Name</th>
                <th>Mobile</th>
                <th>Course</th>
                <th>Status</th>
                <th>Visit Requested</th>
                <th>Submission Date</th>
              </tr>
            </thead>
            <tbody>
              ${filteredInquiries
                .map(
                  (inq) => `
                <tr>
                  <td><strong>${inq.student_name}</strong></td>
                  <td>${inq.parent_name}</td>
                  <td>${inq.mobile_number}</td>
                  <td>${inq.preferred_course}</td>
                  <td>${inq.status}</td>
                  <td>${inq.campus_visit_requested ? "Yes" : "No"}</td>
                  <td>${new Date(inq.created_at).toLocaleDateString()}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          </script>
         </body>
         </html>
      `);
      printWindow.document.close();
      toast.success("PDF print menu opened.");
    }
  };
  // Trigger copy email template
  const handleCopyEmailText = () => {
    navigator.clipboard.writeText(`Subject: ${editedEmailSubject}\n\n${editedEmailBody}`);
    toast.success("Email template copied to clipboard");
  };
  // Launch email draft
  const handleSendEmail = () => {
    if (!selectedInquiry) return;
    const emailTo = selectedInquiry.email || "";
    const subject = encodeURIComponent(editedEmailSubject);
    const body = encodeURIComponent(editedEmailBody);
    window.open(`mailto:${emailTo}?subject=${subject}&body=${body}`, "_blank");
    setShowEmailDialog(false);
  };
  // Launch WhatsApp prefill draft
  const handleSendWhatsApp = () => {
    if (!selectedInquiry) return;
    // Format mobile: strip spaces/dashes, prefix with country if not present (assuming Indian +91 default)
    let cleanMobile = selectedInquiry.mobile_number.replace(/\D/g, "");
    if (cleanMobile.length === 10) {
      cleanMobile = "91" + cleanMobile;
    }
    const text = encodeURIComponent(editedWhatsappBody);
    window.open(`https://wa.me/${cleanMobile}?text=${text}`, "_blank");
    setShowWhatsappDialog(false);
    toast.success("Redirecting to WhatsApp web...");
  };
  // Calculate dashboard statistics
  const totalInquiriesCount = inquiries.length;
  const todaysInquiriesCount = inquiries.filter((i) => isToday(i.created_at)).length;
  const visitsRequestedCount = inquiries.filter((i) => i.campus_visit_requested).length;
  const visitsCompletedCount = inquiries.filter(
    (i) =>
      i.status === "Campus Visit Completed" ||
      i.status === "Admission Interested" ||
      i.status === "Admission Confirmed" ||
      i.status === "Admission Completed",
  ).length;
  const pendingFollowupsCount = inquiries.filter(
    (i) => i.follow_up_date && !i.follow_up_completed,
  ).length;
  const admissionsCompletedCount = inquiries.filter(
    (i) => i.status === "Admission Completed",
  ).length;
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and exports options */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-slate-900">
            Inquiries Management
          </h1>
          <p className="text-xs text-slate-500">
            View, search, filter, and modify registration submissions from the public website.
          </p>
        </div>

        {/* Exports panel */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={handleExportCSV}
            variant="outline"
            size="sm"
            className="rounded-xl h-9 text-slate-700 border-slate-200 hover:bg-slate-100 flex items-center gap-1.5"
          >
            <FileDown className="h-3.5 w-3.5 text-slate-500" />
            <span>CSV</span>
          </Button>
          <Button
            onClick={handleExportExcel}
            variant="outline"
            size="sm"
            className="rounded-xl h-9 text-slate-700 border-slate-200 hover:bg-slate-100 flex items-center gap-1.5"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-slate-500" />
            <span>Excel</span>
          </Button>
          <Button
            onClick={handleExportPDF}
            variant="outline"
            size="sm"
            className="rounded-xl h-9 text-slate-700 border-slate-200 hover:bg-slate-100 flex items-center gap-1.5"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            <span>Print PDF</span>
          </Button>
        </div>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {/* Total Inquiries */}
        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Total Inquiries
              </span>
              <div className="text-3xl font-bold text-slate-900 mt-2">{totalInquiriesCount}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/80 text-slate-600">
              <Users className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="text-xs text-slate-400 mt-2">Lifetime submissions</div>
        </div>

        {/* Today's Inquiries */}
        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Today's Inquiries
              </span>
              <div className="text-3xl font-bold text-slate-900 mt-2">{todaysInquiriesCount}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            <span className="text-xs text-slate-400">Submissions received today</span>
            {todaysInquiriesCount > 0 && (
              <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 w-fit border border-blue-100 mt-0.5">
                +{todaysInquiriesCount} new
              </span>
            )}
          </div>
        </div>

        {/* Campus Visits */}
        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Campus Visits
              </span>
              <div className="text-3xl font-bold text-slate-900 mt-2">
                {visitsCompletedCount}/{visitsRequestedCount}
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <MapPin className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="text-xs text-slate-400 mt-2">Visits completed / requested</div>
        </div>

        {/* Pending Follow-ups */}
        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Pending Follow-ups
              </span>
              <div className="text-3xl font-bold text-slate-900 mt-2">{pendingFollowupsCount}</div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <Clock className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            <span className="text-xs text-slate-400">Counselor follow-ups due</span>
            {pendingFollowupsCount > 0 && (
              <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 w-fit border border-blue-100 mt-0.5">
                Action required
              </span>
            )}
          </div>
        </div>

        {/* Admissions Completed */}
        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Admissions Completed
              </span>
              <div className="text-3xl font-bold text-slate-900 mt-2">
                {admissionsCompletedCount}
              </div>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 text-purple-600">
              <GraduationCap className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="text-xs text-slate-400 mt-2">Fully finalized admissions</div>
        </div>
      </div>

      {/* Filters & search panel */}
      <div className="rounded-2xl border border-slate-200/60 bg-white p-4 shadow-soft">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by student name, parent name, or mobile..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // reset to first page
              }}
              className="pl-9 h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Toggle advanced filters */}
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="ghost"
            size="sm"
            className={cn(
              "rounded-xl h-9 px-4 text-slate-600 hover:bg-slate-100 flex items-center gap-2",
              showFilters && "bg-slate-100",
            )}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
            {showFilters ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </Button>
        </div>

        {/* Collapsible advanced filters */}
        {showFilters && (
          <div className="grid gap-4 mt-4 grid-cols-2 md:grid-cols-4 pt-4 border-t border-slate-100 animate-in fade-in duration-200">
            {/* Preferred Course */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Preferred Course
              </label>
              <select
                value={courseFilter}
                onChange={(e) => {
                  setCourseFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-slate-800 focus:outline-none"
              >
                <option value="all">All Courses</option>
                {coursesList.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Inquiry Status */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Inquiry Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-slate-800 focus:outline-none"
              >
                <option value="all">All Statuses</option>
                {statusesList.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Visit Requested */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Visit Requested
              </label>
              <select
                value={visitFilter}
                onChange={(e) => {
                  setVisitFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-slate-800 focus:outline-none"
              >
                <option value="all">All</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>

            {/* Submission Date Range */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Submission Date
              </label>
              <select
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setPage(1);
                }}
                className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-slate-800 focus:outline-none"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">Past 7 Days</option>
                <option value="month">Past 30 Days</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Table grid */}
      <div className="rounded-2xl border border-slate-200/60 bg-white shadow-soft overflow-hidden">
        {loading ? (
          <div className="flex h-60 items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-800 border-t-transparent" />
          </div>
        ) : paginatedInquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Users className="h-8 w-8 text-slate-300 mb-2" />
            <h3 className="text-sm font-semibold text-slate-700">No inquiries found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-[280px]">
              No entries match the current search filters. Try adjusting your queries.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200/60 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort("student_name")}
                  >
                    <div className="flex items-center gap-1">
                      Student Details
                      {sortBy === "student_name" &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        ))}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort("preferred_course")}
                  >
                    <div className="flex items-center gap-1">
                      Preferred Course
                      {sortBy === "preferred_course" &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        ))}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort("campus_visit_requested")}
                  >
                    <div className="flex items-center gap-1">
                      Campus Tour?
                      {sortBy === "campus_visit_requested" &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        ))}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort("created_at")}
                  >
                    <div className="flex items-center gap-1">
                      Submission Date
                      {sortBy === "created_at" &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        ))}
                    </div>
                  </th>
                  <th
                    className="py-3 px-4 cursor-pointer hover:text-slate-800"
                    onClick={() => handleSort("status")}
                  >
                    <div className="flex items-center gap-1">
                      Status Workflow
                      {sortBy === "status" &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        ))}
                    </div>
                  </th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedInquiries.map((inq) => {
                  const style = STATUS_STYLES[inq.status] || STATUS_STYLES["New Inquiry"];
                  const submittedDate = new Date(inq.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });
                  return (
                    <tr
                      key={inq.id}
                      onClick={() => setSelectedInquiry(inq)}
                      className="hover:bg-slate-50/50 cursor-pointer transition-colors duration-150"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{inq.student_name}</div>
                        <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-x-2">
                          <span>Parent: {inq.parent_name}</span>
                          <span className="text-slate-300">•</span>
                          <span>Ph: {inq.mobile_number}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700 uppercase">
                        {inq.preferred_course}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={cn(
                            "inline-flex h-5 items-center justify-center rounded-full px-2.5 text-[10px] font-semibold border",
                            inq.campus_visit_requested
                              ? "bg-purple-50 text-purple-700 border-purple-100"
                              : "bg-slate-50 text-slate-500 border-slate-100",
                          )}
                        >
                          {inq.campus_visit_requested ? "Yes" : "No"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{submittedDate}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={cn(
                            "inline-flex h-6 items-center justify-center rounded-full px-3 text-xs font-semibold border shadow-sm",
                            style.bg,
                            style.text,
                            style.border,
                          )}
                        >
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setSelectedInquiry(inq)}
                          className="h-8 w-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination panel */}
        {!loading && sortedInquiries.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-4 py-3 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <Button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                Previous
              </Button>
              <Button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                variant="outline"
                size="sm"
                className="rounded-xl"
              >
                Next
              </Button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between text-xs text-slate-500">
              <div>
                Showing{" "}
                <span className="font-semibold text-slate-700">{(page - 1) * pageSize + 1}</span> to{" "}
                <span className="font-semibold text-slate-700">
                  {Math.min(page * pageSize, sortedInquiries.length)}
                </span>{" "}
                of <span className="font-semibold text-slate-700">{sortedInquiries.length}</span>{" "}
                inquiries
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <Button
                    key={idx}
                    onClick={() => setPage(idx + 1)}
                    variant={page === idx + 1 ? "default" : "outline"}
                    className={cn(
                      "h-8 w-8 rounded-lg font-semibold",
                      page === idx + 1 && "bg-[#1B293F] text-white hover:bg-[#1B293F]",
                    )}
                  >
                    {idx + 1}
                  </Button>
                ))}
                <Button
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Details drawer / panel */}
      <Sheet open={!!selectedInquiry} onOpenChange={(open) => !open && setSelectedInquiry(null)}>
        {selectedInquiry && (
          <SheetContent className="w-full sm:max-w-xl overflow-y-auto px-6 py-6 border-l border-slate-200 shadow-xl bg-white animate-in slide-in-from-right duration-300">
            <SheetHeader className="space-y-1 pb-4 border-b border-slate-100">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                Student Admission Record
              </div>
              <SheetTitle className="text-xl font-bold font-sans tracking-tight text-slate-900 mt-1">
                {selectedInquiry.student_name}
              </SheetTitle>
              <SheetDescription className="text-xs text-slate-400 mt-0.5">
                Submitted on {new Date(selectedInquiry.created_at).toLocaleString()}
              </SheetDescription>
            </SheetHeader>

            {/* Quick Actions (Communications) */}
            <div className="py-4 flex flex-wrap items-center gap-2 border-b border-slate-100">
              <Button
                onClick={() => {
                  setSelectedEmailTemplate("visit_confirm");
                  setShowEmailDialog(true);
                }}
                size="sm"
                className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 shadow-none border-none h-9 text-xs flex items-center gap-1.5"
              >
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <span>Send Email</span>
              </Button>
              <Button
                onClick={() => {
                  setSelectedWhatsappTemplate("visit_invite");
                  setShowWhatsappDialog(true);
                }}
                size="sm"
                className="rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 shadow-none border border-emerald-100 h-9 text-xs flex items-center gap-1.5"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </Button>
            </div>

            {/* Student Info Block */}
            <div className="py-5 space-y-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Contact Information
                </h3>
                <Button
                  onClick={() => setIsEditingMetadata(!isEditingMetadata)}
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs font-semibold hover:bg-slate-100"
                >
                  {isEditingMetadata ? "Cancel" : "Edit Info"}
                </Button>
              </div>

              {isEditingMetadata ? (
                <div className="space-y-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Student Name
                      </label>
                      <Input
                        type="text"
                        value={editStudentName}
                        onChange={(e) => setEditStudentName(e.target.value)}
                        className="h-9 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Parent Name
                      </label>
                      <Input
                        type="text"
                        value={editParentName}
                        onChange={(e) => setEditParentName(e.target.value)}
                        className="h-9 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Mobile Number
                      </label>
                      <Input
                        type="text"
                        value={editMobile}
                        onChange={(e) => setEditMobile(e.target.value)}
                        className="h-9 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        value={emailField}
                        onChange={(e) => setEmailField(e.target.value)}
                        placeholder="student@gmail.com"
                        className="h-9 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Preferred Course
                      </label>
                      <select
                        value={editCourse}
                        onChange={(e) => setEditCourse(e.target.value)}
                        className="w-full h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs focus:border-slate-800 focus:outline-none"
                      >
                        {coursesList.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                        Assigned Counselor
                      </label>
                      <Input
                        type="text"
                        value={counselor}
                        onChange={(e) => setCounselor(e.target.value)}
                        placeholder="e.g. Mrs. Shanthi"
                        className="h-9 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                      Inquiry Message
                    </label>
                    <textarea
                      value={editMessage}
                      onChange={(e) => setEditMessage(e.target.value)}
                      rows={2}
                      className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs focus:outline-none focus:border-slate-800 leading-relaxed font-sans resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 py-1">
                    <input
                      type="checkbox"
                      checked={editVisitRequested}
                      onChange={(e) => setEditVisitRequested(e.target.checked)}
                      className="rounded border-slate-300 text-[#1B293F] focus:ring-[#1B293F] h-4 w-4"
                      id="edit-visit"
                    />
                    <label
                      htmlFor="edit-visit"
                      className="text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Campus Visit Requested
                    </label>
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <Button
                      onClick={handleSaveMetadata}
                      size="sm"
                      className="bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl px-4 text-xs font-semibold h-8"
                    >
                      Save Changes
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Student Name
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5">
                      {selectedInquiry.student_name}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Parent Name
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5">
                      {selectedInquiry.parent_name}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Mobile Number
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5 flex items-center gap-1">
                      {selectedInquiry.mobile_number}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Email Address
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5 truncate">
                      {selectedInquiry.email || (
                        <span className="text-slate-400 italic">Not provided</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Preferred Course
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5 uppercase">
                      {selectedInquiry.preferred_course}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Assigned Counselor
                    </div>
                    <div className="font-semibold text-slate-800 mt-0.5">
                      {selectedInquiry.assigned_counselor || (
                        <span className="text-slate-400 italic">Unassigned</span>
                      )}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-[10px] font-medium text-slate-400 uppercase">
                      Inquiry Message
                    </div>
                    <div className="text-slate-600 bg-slate-50 p-3 rounded-xl mt-1 leading-relaxed border border-slate-100">
                      {selectedInquiry.message || (
                        <span className="italic text-slate-400">No message attached</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Workflow & Status Pipeline */}
            <div className="py-5 space-y-3.5 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Admission Workflow Pipeline
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {statusesList.map((st) => {
                  const isActive = selectedInquiry.status === st;
                  const style = STATUS_STYLES[st];
                  return (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(st)}
                      className={cn(
                        "rounded-xl border p-2 text-center text-[10px] font-semibold transition-all duration-200 flex flex-col justify-center items-center h-12 outline-none",
                        isActive
                          ? `${style.bg} ${style.text} ${style.border} ring-2 ring-offset-1 ring-slate-800 shadow-soft scale-[1.02]`
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50/50",
                      )}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Follow-up Section */}
            <div className="py-5 space-y-4 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-600" />
                Counselor Follow-ups
              </h3>

              <div className="grid gap-3 sm:grid-cols-2 bg-slate-50/40 p-4 rounded-2xl border border-slate-100 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                    Schedule Follow-up Date
                  </label>
                  <Input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="h-9 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div className="flex flex-col justify-end pb-1.5">
                  <label className="flex items-center gap-2 cursor-pointer py-1">
                    <input
                      type="checkbox"
                      checked={isFollowUpCompleted}
                      onChange={(e) => setIsFollowUpCompleted(e.target.checked)}
                      className="rounded border-slate-300 text-[#1B293F] focus:ring-[#1B293F] h-4 w-4"
                    />
                    <span className="font-semibold text-slate-700">Follow-up completed?</span>
                  </label>
                </div>
                <div className="col-span-2 flex justify-end">
                  <Button
                    onClick={handleSaveMetadata}
                    size="sm"
                    className="bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl px-4 text-xs font-semibold h-8"
                  >
                    Update Schedule
                  </Button>
                </div>
              </div>
            </div>

            {/* Internal Notes Logs Section */}
            <div className="py-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-slate-600" />
                Counselor Internal Notes ({selectedInquiry.notes?.length || 0})
              </h3>

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Type an internal note/update..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800 text-xs h-9"
                />
                <Button
                  type="submit"
                  disabled={!newNote.trim()}
                  className="bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl h-9 text-xs font-semibold px-4"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Note
                </Button>
              </form>

              {/* Notes Timeline */}
              {!selectedInquiry.notes || selectedInquiry.notes.length === 0 ? (
                <div className="text-center p-4 bg-slate-50/40 rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
                  No notes recorded yet. Add one above to start the conversation history.
                </div>
              ) : (
                <div className="relative pl-4 space-y-4 border-l border-slate-200 mt-2">
                  {selectedInquiry.notes.map((note) => (
                    <div key={note.id} className="relative text-xs">
                      {/* dot */}
                      <span className="absolute -left-[20.5px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-800 shadow-soft" />
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span>{note.admin_name}</span>
                        <span>{new Date(note.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-600 mt-1 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        {note.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </SheetContent>
        )}
      </Sheet>

      {/* EMAIL TEMPLATES DIALOG */}
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        {selectedInquiry && (
          <DialogContent className="sm:rounded-3xl border border-slate-200 bg-white p-6 shadow-xl gap-0 pointer-events-auto max-w-lg">
            <h3 className="text-base font-bold text-slate-900 font-sans">
              Send Email Communication
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select a template and edit details prior to sending.
            </p>

            <div className="mt-4 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 uppercase">
                  Select Template
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(emailTemplates).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedEmailTemplate(key)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all",
                        selectedEmailTemplate === key
                          ? "bg-slate-900 border-slate-900 text-white font-semibold"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50",
                      )}
                    >
                      {value.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 uppercase">
                  Subject
                </label>
                <Input
                  value={editedEmailSubject}
                  onChange={(e) => setEditedEmailSubject(e.target.value)}
                  className="h-9 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 uppercase font-sans">
                  Body
                </label>
                <textarea
                  value={editedEmailBody}
                  onChange={(e) => setEditedEmailBody(e.target.value)}
                  rows={8}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs focus:outline-none focus:border-slate-800 leading-relaxed font-sans resize-none"
                />
              </div>

              {/* Display a warning if student email is missing */}
              {!selectedInquiry.email && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-800 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="text-[11px]">
                    <span className="font-bold">Missing Email Address:</span> You need to enter the
                    student's email inside "Edit Info" on the details drawer before drafting.
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2 text-xs">
              <Button
                onClick={handleCopyEmailText}
                variant="outline"
                className="rounded-xl border border-slate-200 h-9"
              >
                Copy Content
              </Button>
              <Button
                onClick={handleSendEmail}
                disabled={!selectedInquiry.email}
                className="bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl h-9 px-4 font-semibold flex items-center gap-1.5"
              >
                <Send className="h-3 w-3" />
                <span>Launch Mail Client</span>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* WHATSAPP TEMPLATES DIALOG */}
      <Dialog open={showWhatsappDialog} onOpenChange={setShowWhatsappDialog}>
        {selectedInquiry && (
          <DialogContent className="sm:rounded-3xl border border-slate-200 bg-white p-6 shadow-xl gap-0 pointer-events-auto max-w-lg">
            <h3 className="text-base font-bold text-slate-900 font-sans">Send WhatsApp Message</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Select a prefilled message draft to send directly.
            </p>

            <div className="mt-4 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 uppercase">
                  Select Template
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(whatsappTemplates).map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedWhatsappTemplate(key)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all",
                        selectedWhatsappTemplate === key
                          ? "bg-slate-900 border-slate-900 text-white font-semibold"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50",
                      )}
                    >
                      {value.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-500 uppercase">
                  Message Body
                </label>
                <textarea
                  value={editedWhatsappBody}
                  onChange={(e) => setEditedWhatsappBody(e.target.value)}
                  rows={5}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs focus:outline-none focus:border-slate-800 leading-relaxed font-sans resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 text-xs">
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(editedWhatsappBody);
                  toast.success("WhatsApp message text copied!");
                }}
                variant="outline"
                className="rounded-xl border border-slate-200 h-9"
              >
                Copy Text
              </Button>
              <Button
                onClick={handleSendWhatsApp}
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-9 px-4 font-semibold flex items-center gap-1.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send WhatsApp</span>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
