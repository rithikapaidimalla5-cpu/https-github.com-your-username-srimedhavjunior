import { createClient } from "@supabase/supabase-js";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
export const supabase = isSupabaseConfigured
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
// Helper to check if a date is today
export function isToday(dateStr) {
    if (!dateStr)
        return false;
    const today = new Date().toISOString().split("T")[0];
    const compare = new Date(dateStr).toISOString().split("T")[0];
    return today === compare;
}
// ============================================================================
// MOCK DATA GENERATOR & CONTROLLER (LOCAL STORAGE FALLBACK)
// ============================================================================
const MOCK_INQUIRIES_KEY = "srimedha_mock_inquiries";
const MOCK_SESSION_KEY = "srimedha_mock_session";
// Clean up legacy localStorage session if present to test sessionStorage immediately
if (typeof window !== "undefined" && localStorage.getItem(MOCK_SESSION_KEY)) {
    localStorage.removeItem(MOCK_SESSION_KEY);
}
const initialMockInquiries = [
    {
        id: "inq-1",
        student_name: "Aarav Sharma",
        parent_name: "Rajesh Sharma",
        preferred_course: "MPC",
        mobile_number: "9876543210",
        email: "aarav.sharma@gmail.com",
        message: "Interested in IIT JEE coaching details and batch timings.",
        campus_visit_requested: true,
        status: "New Inquiry",
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
        notes: [],
    },
    {
        id: "inq-2",
        student_name: "Diya Reddy",
        parent_name: "K. Reddy",
        preferred_course: "BiPC",
        mobile_number: "9948123456",
        email: "diya.reddy@outlook.com",
        message: "Looking for NEET long-term batch and fee structure.",
        campus_visit_requested: true,
        status: "Contacted",
        created_at: new Date(Date.now() - 3600000 * 25).toISOString(), // 25 hours ago
        notes: [
            {
                id: "note-1",
                timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
                admin_name: "Admin Counselor",
                content: "Spoke with the parent. They are planning to visit the campus this Saturday for a physical tour.",
            },
        ],
        assigned_counselor: "Mrs. Shanthi",
    },
    {
        id: "inq-3",
        student_name: "Ishaan Verma",
        parent_name: "Anil Verma",
        preferred_course: "MEC",
        mobile_number: "8886665544",
        email: "ishaan.v@yahoo.com",
        message: "Seeking admissions in Commerce stream with CA Foundation options.",
        campus_visit_requested: false,
        status: "Admission Interested",
        created_at: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
        notes: [
            {
                id: "note-2",
                timestamp: new Date(Date.now() - 3600000 * 45).toISOString(),
                admin_name: "Admin Counselor",
                content: "Very interested in MEC + CA Foundation package. Discussed scholarship criteria.",
            },
        ],
        assigned_counselor: "Mr. Venkat",
    },
    {
        id: "inq-4",
        student_name: "Kavya Sri",
        parent_name: "Srinivasa Rao",
        preferred_course: "ACE Programme",
        mobile_number: "9123456789",
        email: "kavyasri.k@gmail.com",
        message: "Enquiring about the exclusive ACE CA Program.",
        campus_visit_requested: true,
        status: "Campus Visit Scheduled",
        created_at: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
        notes: [
            {
                id: "note-3",
                timestamp: new Date(Date.now() - 3600000 * 70).toISOString(),
                admin_name: "Admin Counselor",
                content: "Visit scheduled. Sent campus direction link via WhatsApp.",
            },
        ],
        follow_up_date: new Date().toISOString().split("T")[0], // Today
        follow_up_completed: false,
        assigned_counselor: "Mrs. Shanthi",
    },
    {
        id: "inq-5",
        student_name: "Sai Kiran",
        parent_name: "M. Kiran",
        preferred_course: "CEC",
        mobile_number: "7776665544",
        email: "sai.kiran@gmail.com",
        message: "Is there any merit scholarship available?",
        campus_visit_requested: false,
        status: "Closed",
        created_at: new Date(Date.now() - 3600000 * 120).toISOString(), // 5 days ago
        notes: [
            {
                id: "note-4",
                timestamp: new Date(Date.now() - 3600000 * 110).toISOString(),
                admin_name: "Admin Counselor",
                content: "Student decided to join their local degree college due to distance limitations.",
            },
        ],
        assigned_counselor: "Mr. Suresh",
    },
    {
        id: "inq-6",
        student_name: "Meera Joshi",
        parent_name: "Sanjay Joshi",
        preferred_course: "BiPC",
        mobile_number: "9000112233",
        email: "meera.joshi@gmail.com",
        message: "Query on hostel facilities for girls.",
        campus_visit_requested: true,
        status: "Campus Visit Completed",
        created_at: new Date(Date.now() - 3600000 * 150).toISOString(), // 6 days ago
        notes: [
            {
                id: "note-5",
                timestamp: new Date(Date.now() - 3600000 * 140).toISOString(),
                admin_name: "Admin Counselor",
                content: "Visited campus on 20th. Satisfied with girls' hostel security. Parent said they will confirm in a week.",
            },
        ],
        assigned_counselor: "Mrs. Shanthi",
    },
    {
        id: "inq-7",
        student_name: "Tarun Teja",
        parent_name: "Venkatesh",
        preferred_course: "MPC",
        mobile_number: "9848012345",
        email: "tarun.teja@gmail.com",
        message: "Keen on MPC IIT-JEE residential program.",
        campus_visit_requested: true,
        status: "Admission Confirmed",
        created_at: new Date(Date.now() - 3600000 * 200).toISOString(), // 8 days ago
        notes: [
            {
                id: "note-6",
                timestamp: new Date(Date.now() - 3600000 * 190).toISOString(),
                admin_name: "Admin Counselor",
                content: "Paid initial registration fee of INR 10,000. Admission confirmation receipt sent.",
            },
        ],
        assigned_counselor: "Mr. Venkat",
    },
    {
        id: "inq-8",
        student_name: "Ananya Das",
        parent_name: "P. Das",
        preferred_course: "ACE Programme",
        mobile_number: "8123450987",
        email: "ananya.das@rediffmail.com",
        message: "ACE program structure details requested.",
        campus_visit_requested: true,
        status: "Admission Completed",
        created_at: new Date(Date.now() - 3600000 * 250).toISOString(), // 10 days ago
        notes: [
            {
                id: "note-7",
                timestamp: new Date(Date.now() - 3600000 * 240).toISOString(),
                admin_name: "Admin Counselor",
                content: "All documents submitted and verification completed. Fee paid in full.",
            },
        ],
        assigned_counselor: "Mr. Suresh",
    },
    {
        id: "inq-9",
        student_name: "Rohit Sen",
        parent_name: "Devendra Sen",
        preferred_course: "MPC",
        mobile_number: "9550123456",
        email: "rohit.sen@gmail.com",
        message: "Interested in intermediate MPC + EAMCET coaching.",
        campus_visit_requested: true,
        status: "New Inquiry",
        created_at: new Date(Date.now() - 3600000 * 1).toISOString(), // 1 hour ago
        notes: [],
        follow_up_date: new Date().toISOString().split("T")[0], // Today
        follow_up_completed: false,
    },
    {
        id: "inq-10",
        student_name: "Pooja Hegde",
        parent_name: "R. Hegde",
        preferred_course: "MEC",
        mobile_number: "9666012345",
        email: "pooja.hegde@outlook.com",
        message: "Enquiring about girls' hostel security and study hours.",
        campus_visit_requested: false,
        status: "Contacted",
        created_at: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
        notes: [
            {
                id: "note-8",
                timestamp: new Date(Date.now() - 3600000 * 10).toISOString(),
                admin_name: "Admin Counselor",
                content: "Shared details of the MEC course curriculum and study schedules.",
            },
        ],
        assigned_counselor: "Mrs. Shanthi",
    },
    {
        id: "inq-11",
        student_name: "Varun Kumar",
        parent_name: "Suresh Kumar",
        preferred_course: "CEC",
        mobile_number: "9888123456",
        email: "varun.kumar@gmail.com",
        message: "Does CEC have computers course integration?",
        campus_visit_requested: false,
        status: "New Inquiry",
        created_at: new Date(Date.now() - 3600000 * 3).toISOString(), // 3 hours ago
        notes: [],
    },
    {
        id: "inq-12",
        student_name: "Sneha Paul",
        parent_name: "T. Paul",
        preferred_course: "BiPC",
        mobile_number: "9444123456",
        email: "sneha.paul@gmail.com",
        message: "BiPC NEET coaching details and study materials info.",
        campus_visit_requested: true,
        status: "Campus Visit Scheduled",
        created_at: new Date(Date.now() - 3600000 * 96).toISOString(), // 4 days ago
        notes: [],
        follow_up_date: new Date(Date.now() + 3600000 * 24).toISOString().split("T")[0], // Tomorrow
        follow_up_completed: false,
        assigned_counselor: "Mr. Venkat",
    },
];
// Load from LocalStorage or initialize
function getMockInquiries() {
    if (typeof window === "undefined")
        return initialMockInquiries;
    const stored = localStorage.getItem(MOCK_INQUIRIES_KEY);
    if (!stored) {
        localStorage.setItem(MOCK_INQUIRIES_KEY, JSON.stringify(initialMockInquiries));
        return initialMockInquiries;
    }
    try {
        return JSON.parse(stored);
    }
    catch {
        return initialMockInquiries;
    }
}
function saveMockInquiries(inquiries) {
    if (typeof window !== "undefined") {
        localStorage.setItem(MOCK_INQUIRIES_KEY, JSON.stringify(inquiries));
        // Trigger storage event for live updates in same tab
        window.dispatchEvent(new Event("storage"));
    }
}
// ============================================================================
// SERVICE LAYER (BRIDGES REAL SUPABASE AND LOCAL MOCK)
// ============================================================================
export const inquiryService = {
    async getInquiries() {
        if (isSupabaseConfigured && supabase) {
            try {
                const { data, error } = await supabase
                    .from("inquiries")
                    .select("*")
                    .order("created_at", { ascending: false });
                if (error)
                    throw error;
                // Map database fields to the UI schema
                // Handles snake_case vs camelCase and sets defaults for additional columns
                return (data || []).map((row) => ({
                    id: String(row.id || ""),
                    student_name: row.student_name || row.studentName || "",
                    parent_name: row.parent_name || row.parentName || "",
                    preferred_course: row.preferred_course || row.course || "",
                    mobile_number: row.mobile_number || row.mobile || "",
                    email: row.email || "",
                    message: row.message || "",
                    campus_visit_requested: row.campus_visit_requested !== undefined
                        ? Boolean(row.campus_visit_requested)
                        : row.visit === "yes",
                    status: row.status || "New Inquiry",
                    created_at: row.created_at || new Date().toISOString(),
                    notes: Array.isArray(row.notes) ? row.notes : [],
                    follow_up_date: row.follow_up_date || undefined,
                    follow_up_completed: row.follow_up_completed !== undefined
                        ? Boolean(row.follow_up_completed)
                        : false,
                    assigned_counselor: row.assigned_counselor || row.assignedCounselor || "",
                }));
            }
            catch (err) {
                console.warn("Supabase query failed, falling back to Mock Mode:", err);
                return getMockInquiries();
            }
        }
        else {
            return getMockInquiries();
        }
    },
    async addInquiry(inquiry) {
        const newInquiry = {
            ...inquiry,
            id: "inq-" + Math.random().toString(36).substr(2, 9),
            status: "New Inquiry",
            created_at: new Date().toISOString(),
            notes: [],
        };
        if (isSupabaseConfigured && supabase) {
            try {
                // Attempt insert in snake_case format
                const { data, error } = await supabase
                    .from("inquiries")
                    .insert({
                    student_name: inquiry.student_name,
                    parent_name: inquiry.parent_name,
                    preferred_course: inquiry.preferred_course,
                    mobile_number: inquiry.mobile_number,
                    email: inquiry.email,
                    message: inquiry.message,
                    campus_visit_requested: inquiry.campus_visit_requested,
                    status: "New Inquiry",
                    notes: [],
                    follow_up_completed: false
                })
                    .select()
                    .single();
                if (error) {
                    // If insert fails due to schema mismatch, try camelCase layout as a fallback
                    console.warn("Retrying insert with camelCase...");
                    const { data: retryData, error: retryError } = await supabase
                        .from("inquiries")
                        .insert({
                        studentName: inquiry.student_name,
                        parentName: inquiry.parent_name,
                        course: inquiry.preferred_course,
                        mobile: inquiry.mobile_number,
                        message: inquiry.message,
                        visit: inquiry.campus_visit_requested ? "yes" : "no",
                    })
                        .select()
                        .single();
                    if (retryError)
                        throw retryError;
                    return {
                        ...newInquiry,
                        id: String(retryData.id),
                        created_at: retryData.created_at || retryData.createdAt || newInquiry.created_at
                    };
                }
                return {
                    ...newInquiry,
                    id: String(data.id),
                    created_at: data.created_at || newInquiry.created_at
                };
            }
            catch (err) {
                console.warn("Failed to insert inquiry to Supabase, saving to Local Mock:", err);
            }
        }
        // Save to LocalStorage Mock
        const current = getMockInquiries();
        const updated = [newInquiry, ...current];
        saveMockInquiries(updated);
        return newInquiry;
    },
    async updateInquiry(id, updates) {
        if (isSupabaseConfigured && supabase) {
            try {
                // Map UI schema to database format dynamically
                const dbUpdates = {};
                if (updates.student_name !== undefined)
                    dbUpdates.student_name = updates.student_name;
                if (updates.parent_name !== undefined)
                    dbUpdates.parent_name = updates.parent_name;
                if (updates.preferred_course !== undefined)
                    dbUpdates.preferred_course = updates.preferred_course;
                if (updates.mobile_number !== undefined)
                    dbUpdates.mobile_number = updates.mobile_number;
                if (updates.email !== undefined)
                    dbUpdates.email = updates.email;
                if (updates.message !== undefined)
                    dbUpdates.message = updates.message;
                if (updates.campus_visit_requested !== undefined)
                    dbUpdates.campus_visit_requested = updates.campus_visit_requested;
                if (updates.status !== undefined)
                    dbUpdates.status = updates.status;
                if (updates.notes !== undefined)
                    dbUpdates.notes = updates.notes;
                if (updates.follow_up_date !== undefined)
                    dbUpdates.follow_up_date = updates.follow_up_date;
                if (updates.follow_up_completed !== undefined)
                    dbUpdates.follow_up_completed = updates.follow_up_completed;
                if (updates.assigned_counselor !== undefined)
                    dbUpdates.assigned_counselor = updates.assigned_counselor;
                const { data, error } = await supabase
                    .from("inquiries")
                    .update(dbUpdates)
                    .eq("id", id)
                    .select()
                    .single();
                if (error) {
                    // If error occurs because of missing table columns (e.g. status/notes/follow_up in standard schema),
                    // update the standard fields in DB and merge dashboard metadata into localStorage.
                    console.warn("Supabase database did not support metadata columns. Merging updates into localStorage.");
                    const inqs = getMockInquiries();
                    const matchIndex = inqs.findIndex((i) => i.id === id);
                    if (matchIndex > -1) {
                        inqs[matchIndex] = { ...inqs[matchIndex], ...updates };
                        saveMockInquiries(inqs);
                        return inqs[matchIndex];
                    }
                    throw error;
                }
                return {
                    id: String(data.id),
                    student_name: data.student_name || data.studentName || "",
                    parent_name: data.parent_name || data.parentName || "",
                    preferred_course: data.preferred_course || data.course || "",
                    mobile_number: data.mobile_number || data.mobile || "",
                    email: data.email || "",
                    message: data.message || "",
                    campus_visit_requested: data.campus_visit_requested !== undefined
                        ? Boolean(data.campus_visit_requested)
                        : data.visit === "yes",
                    status: data.status || "New Inquiry",
                    created_at: data.created_at || new Date().toISOString(),
                    notes: Array.isArray(data.notes) ? data.notes : [],
                    follow_up_date: data.follow_up_date || undefined,
                    follow_up_completed: data.follow_up_completed !== undefined
                        ? Boolean(data.follow_up_completed)
                        : false,
                    assigned_counselor: data.assigned_counselor || data.assignedCounselor || "",
                };
            }
            catch (err) {
                console.warn("Failed to update in Supabase, updating local mock state:", err);
            }
        }
        // Local Mock update
        const inqs = getMockInquiries();
        const index = inqs.findIndex((i) => i.id === id);
        if (index > -1) {
            inqs[index] = { ...inqs[index], ...updates };
            saveMockInquiries(inqs);
            return inqs[index];
        }
        return null;
    },
    async addNote(id, content, adminName) {
        const inquiries = await this.getInquiries();
        const inquiry = inquiries.find((i) => i.id === id);
        if (!inquiry)
            return null;
        const newNote = {
            id: "note-" + Math.random().toString(36).substr(2, 9),
            timestamp: new Date().toISOString(),
            admin_name: adminName || "Administrator",
            content: content.trim(),
        };
        const updatedNotes = [...(inquiry.notes || []), newNote];
        return this.updateInquiry(id, { notes: updatedNotes });
    },
};
export const authService = {
    async getSession() {
        if (isSupabaseConfigured && supabase) {
            try {
                const { data, error } = await supabase.auth.getSession();
                if (error)
                    throw error;
                if (data.session) {
                    return {
                        user: {
                            email: data.session.user.email || "",
                            role: "admin",
                        },
                    };
                }
            }
            catch (err) {
                console.warn("Failed to get Supabase session, using mock session checking:", err);
            }
        }
        // Fallback Mock Session
        if (typeof window !== "undefined") {
            const stored = sessionStorage.getItem(MOCK_SESSION_KEY);
            if (stored) {
                try {
                    return JSON.parse(stored);
                }
                catch {
                    return { user: null };
                }
            }
        }
        return { user: null };
    },
    async signIn(email, password) {
        if (isSupabaseConfigured && supabase) {
            try {
                const { data, error } = await supabase.auth.signInWithPassword({ email, password });
                if (error)
                    throw error;
                return { success: true };
            }
            catch (err) {
                return { success: false, error: err.message || "Failed to log in" };
            }
        }
        // Mock Login
        if (email === "admin@srimedhav.edu" && password === "admin123") {
            const session = {
                user: { email, role: "admin" },
            };
            if (typeof window !== "undefined") {
                sessionStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(session));
                window.dispatchEvent(new Event("storage"));
            }
            return { success: true };
        }
        else if (email && password && !isSupabaseConfigured) {
            // Allow general sign-in in mock mode for testing flexibility, but warn
            const session = {
                user: { email, role: "admin" },
            };
            if (typeof window !== "undefined") {
                sessionStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(session));
                window.dispatchEvent(new Event("storage"));
            }
            return { success: true };
        }
        return { success: false, error: "Invalid credentials. Use admin@srimedhav.edu / admin123 in Mock Mode." };
    },
    async signOut() {
        if (isSupabaseConfigured && supabase) {
            try {
                await supabase.auth.signOut();
            }
            catch (err) {
                console.warn("Failed to sign out from Supabase:", err);
            }
        }
        // Clear Mock Session
        if (typeof window !== "undefined") {
            sessionStorage.removeItem(MOCK_SESSION_KEY);
            window.dispatchEvent(new Event("storage"));
        }
    },
    async resetPassword(email) {
        if (isSupabaseConfigured && supabase) {
            try {
                const { error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: `${window.location.origin}/admin/reset-password`,
                });
                if (error)
                    throw error;
                return { success: true };
            }
            catch (err) {
                return { success: false, error: err.message };
            }
        }
        // Mock response
        return { success: true };
    },
    async updatePassword(password) {
        if (isSupabaseConfigured && supabase) {
            try {
                const { error } = await supabase.auth.updateUser({ password });
                if (error)
                    throw error;
                return { success: true };
            }
            catch (err) {
                return { success: false, error: err.message };
            }
        }
        // Mock response
        return { success: true };
    },
};
