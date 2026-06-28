import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { inquiryService } from "@/lib/supabase";
const schema = z.object({
  studentName: z.string().trim().min(2, "Enter student name").max(80),
  parentName: z.string().trim().min(2, "Enter parent name").max(80),
  course: z.string().min(1, "Select a preferred course"),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile"),
  message: z.string().trim().max(500).optional(),
  visit: z.enum(["yes", "no"]),
});
const courses = ["MPC", "BiPC", "CEC", "MEC", "ACE Programme"];
export function BookVisitModal({ open, onOpenChange }) {
  const [visit, setVisit] = useState("yes");
  const [submitting, setSubmitting] = useState(false);
  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      studentName: String(fd.get("studentName") ?? ""),
      parentName: String(fd.get("parentName") ?? ""),
      course: String(fd.get("course") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      message: String(fd.get("message") ?? ""),
      visit,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your inputs");
      return;
    }
    setSubmitting(true);
    try {
      await inquiryService.addInquiry({
        student_name: parsed.data.studentName,
        parent_name: parsed.data.parentName,
        preferred_course: parsed.data.course,
        mobile_number: parsed.data.mobile,
        message: parsed.data.message,
        campus_visit_requested: parsed.data.visit === "yes",
      });
      toast.success("Inquiry received — we will reach out shortly.");
      onOpenChange(false);
      e.target.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-md"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="fixed left-1/2 top-1/2 z-[70] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-border bg-card shadow-glow"
              >
                <div className="relative px-4 pb-1 pt-5 sm:px-5 sm:pt-5">
                  <Dialog.Close
                    className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </Dialog.Close>
                  <div className="eyebrow">Inquiry</div>
                  <Dialog.Title className="mt-1 font-display text-xl font-semibold text-primary sm:text-2xl">
                    Begin the conversation
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-[13px] text-muted-foreground">
                    Share a few details and our admissions team will be in touch.
                  </Dialog.Description>
                </div>
                <form
                  onSubmit={onSubmit}
                  className="grid gap-2.5 px-4 pb-5 pt-3 sm:gap-3 sm:px-5 sm:pb-5"
                >
                  <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                    <Field label="Student name" name="studentName" placeholder="Aarav Sharma" />
                    <Field label="Parent name" name="parentName" placeholder="Rajesh Sharma" />
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                    <div className="grid gap-1">
                      <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        Preferred course
                      </label>
                      <select
                        name="course"
                        defaultValue=""
                        className="h-9 rounded-lg border border-input bg-background px-3 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
                      >
                        <option value="" disabled>
                          Select a course
                        </option>
                        {courses.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Field
                      label="Mobile number"
                      name="mobile"
                      placeholder="98XXXXXXXX"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="grid gap-1">
                    <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      Message (optional)
                    </label>
                    <textarea
                      name="message"
                      rows={1}
                      placeholder="Anything specific you'd like to discuss?"
                      className="resize-none rounded-lg border border-input bg-background px-3 py-1.5 text-xs transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
                    />
                  </div>

                  <div className="grid gap-1.5 rounded-xl border border-border bg-secondary/60 p-2.5">
                    <div className="text-xs font-medium text-foreground">Book a campus visit</div>
                    <div className="flex gap-2">
                      {["yes", "no"].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setVisit(v)}
                          className={`flex-1 rounded-lg border px-4 py-1.5 text-xs font-medium capitalize transition-all ${
                            visit === v
                              ? "border-primary bg-primary text-primary-foreground shadow-soft"
                              : "border-border bg-card text-foreground/80 hover:border-primary/40"
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group mt-1 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-soft transition-all hover:translate-y-[-1px] hover:shadow-elevated disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Submit inquiry"}
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
function Field({ label, name, placeholder, inputMode }) {
  return (
    <div className="grid gap-1">
      <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        placeholder={placeholder}
        inputMode={inputMode}
        className="h-9 rounded-lg border border-input bg-background px-3 text-sm transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/12"
      />
    </div>
  );
}
