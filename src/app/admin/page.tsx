"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  MessageSquare,
  FileCheck,
  CreditCard,
  Globe,
  Settings,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Download,
  Upload,
  Plus,
} from "lucide-react";
import {
  DEMO_ENQUIRIES,
  DEMO_APPLICATIONS,
  INITIAL_SCHOOL_PROFILE,
  AdmissionEnquiry,
  AdmissionApplication,
  EnquiryStatus,
  ApplicationStatus,
  loadEnquiries,
  saveEnquiries,
  loadApplications,
  saveApplications,
  FacultyMember,
  loadFaculty,
  saveFaculty,
  GalleryPhoto,
  loadGalleryPhotos,
  saveGalleryPhotos,
} from "@/lib/store";

type AdminTab = "overview" | "enquiries" | "applications" | "fees" | "cms" | "settings";

interface UploadedGalleryItem {
  id: string;
  title: string;
  category: string;
  previewUrl: string;
  consentVerified: boolean;
}

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("admin@holylightacademy.example");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<AdminTab>("overview");
  const [role, setRole] = useState<
    "SUPER_ADMIN" | "PRINCIPAL" | "ADMISSION_ADMIN" | "ACCOUNTS_ADMIN" | "CONTENT_ADMIN"
  >("SUPER_ADMIN");
  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>(DEMO_ENQUIRIES);
  const [applications, setApplications] = useState<AdmissionApplication[]>(DEMO_APPLICATIONS);
  const [admissionsOpen, setAdmissionsOpen] = useState(INITIAL_SCHOOL_PROFILE.admissionsOpen);

  useEffect(() => {
    setEnquiries(loadEnquiries());
    setApplications(loadApplications());
    setFacultyList(loadFaculty());
    setUploadedGallery(
      loadGalleryPhotos().map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        previewUrl: p.imageUrl,
        consentVerified: p.consentVerified,
      }))
    );
  }, []);

  // CMS State
  const [schoolPhone, setSchoolPhone] = useState(INITIAL_SCHOOL_PROFILE.phone);
  const [schoolEmail, setSchoolEmail] = useState(INITIAL_SCHOOL_PROFILE.email);
  const [principalMsg, setPrincipalMsg] = useState(INITIAL_SCHOOL_PROFILE.principalMessageEn);
  const [cmsSaved, setCmsSaved] = useState(false);

  // Gallery Upload State
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryCategory, setGalleryCategory] = useState("School Events");
  const [galleryConsent, setGalleryConsent] = useState(false);
  const [galleryPreview, setGalleryPreview] = useState<string | null>(null);
  const [uploadedGallery, setUploadedGallery] = useState<UploadedGalleryItem[]>([]);

  // Faculty Management State
  const [facultyList, setFacultyList] = useState<FacultyMember[]>([]);
  const [facName, setFacName] = useState("");
  const [facDesignation, setFacDesignation] = useState("");
  const [facSubject, setFacSubject] = useState("");
  const [facQualification, setFacQualification] = useState("");
  const [facPhoto, setFacPhoto] = useState<string | undefined>(undefined);

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) => {
      const next = prev.map((e) => (e.id === id ? { ...e, status } : e));
      saveEnquiries(next);
      return next;
    });
  };

  const updateApplicationStatus = (id: string, status: ApplicationStatus, message: string) => {
    setApplications((prev) => {
      const next = prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              admissionNumber:
                status === "ADMISSION_CONFIRMED"
                  ? `HLA-STU-2026-${Math.floor(100 + Math.random() * 900)}`
                  : a.admissionNumber,
              timeline: [...a.timeline, { status, message, timestamp: new Date().toLocaleString() }],
            }
          : a
      );
      saveApplications(next);
      return next;
    });
  };

  const verifyFee = (id: string) => {
    setApplications((prev) => {
      const next = prev.map((a) =>
        a.id === id
          ? {
              ...a,
              feeStatus: "VERIFIED" as const,
              receiptNumber: `RCPT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
              feeAmount: 2500,
              feeMethod: "UPI",
            }
          : a
      );
      saveApplications(next);
      return next;
    });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setGalleryPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryPreview || !galleryTitle || !galleryConsent) return;
    const newItem: UploadedGalleryItem = {
      id: `gal-${Date.now()}`,
      title: galleryTitle,
      category: galleryCategory,
      previewUrl: galleryPreview,
      consentVerified: galleryConsent,
    };
    const next = [newItem, ...uploadedGallery];
    setUploadedGallery(next);
    saveGalleryPhotos(
      next.map((item): GalleryPhoto => ({
        id: item.id,
        title: item.title,
        category: item.category,
        imageUrl: item.previewUrl,
        consentVerified: item.consentVerified,
      }))
    );
    setGalleryTitle("");
    setGalleryPreview(null);
    setGalleryConsent(false);
  };

  const allowedTabs: Record<typeof role, AdminTab[]> = {
    SUPER_ADMIN: ["overview", "enquiries", "applications", "fees", "cms", "settings"],
    PRINCIPAL: ["overview", "applications", "settings"],
    ADMISSION_ADMIN: ["overview", "enquiries", "applications"],
    ACCOUNTS_ADMIN: ["overview", "fees"],
    CONTENT_ADMIN: ["overview", "cms"],
  };

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = (
    [
      { id: "overview", label: "Dashboard", icon: LayoutDashboard },
      { id: "enquiries", label: "Enquiries", icon: MessageSquare },
      { id: "applications", label: "Applications", icon: FileCheck },
      { id: "fees", label: "Fees & Receipts", icon: CreditCard },
      { id: "cms", label: "Website CMS", icon: Globe },
      { id: "settings", label: "Settings & Roles", icon: Settings },
    ] as { id: AdminTab; label: string; icon: React.ElementType }[]
  ).filter((item) => allowedTabs[role].includes(item.id));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-navy-900">Admin Portal Login</h1>
            <p className="text-xs text-slate-500">Kidzee Alipurduar • Staff Access Only</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const rolePasswords: Record<typeof role, string> = {
                SUPER_ADMIN: "HLA@Super2026",
                PRINCIPAL: "HLA@Principal2026",
                ADMISSION_ADMIN: "HLA@Admission2026",
                ACCOUNTS_ADMIN: "HLA@Accounts2026",
                CONTENT_ADMIN: "HLA@Content2026",
              };
              if (loginPassword !== rolePasswords[role]) {
                setLoginError("Invalid password for the selected role.");
                return;
              }
              setLoginError("");
              setIsAuthenticated(true);
            }}
            className="space-y-4"
          >
            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {loginError}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Staff Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="Enter staff password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Staff Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as typeof role)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="SUPER_ADMIN">Super Admin</option>
                <option value="PRINCIPAL">Principal</option>
                <option value="ADMISSION_ADMIN">Admission Admin</option>
                <option value="ACCOUNTS_ADMIN">Accounts Admin</option>
                <option value="CONTENT_ADMIN">Content Admin</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-navy-900 hover:bg-royal-700 text-white font-bold text-sm cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>
          <div className="text-center">
            <Link href="/" className="text-xs text-royal-700 hover:underline">
              ← Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-navy-950 text-slate-300 hidden md:flex flex-col shrink-0">
        <div className="p-6 border-b border-navy-800">
          <div className="text-white font-bold text-base">Kidzee Alipurduar</div>
          <div className="text-xs text-gold-400 mt-0.5">Admission & CMS Portal</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  tab === item.id ? "bg-royal-700 text-white" : "hover:bg-navy-900 text-slate-300"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-navy-800 space-y-2">
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="block w-full text-left text-xs text-rose-300 hover:text-rose-200 cursor-pointer"
          >
            Sign Out ({role.replace(/_/g, " ")})
          </button>
          <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Public Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-bold text-navy-900 capitalize">{tab}</h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                <ShieldAlert className="w-3.5 h-3.5" />
                Demo Mode (Sample Data)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs text-slate-500">Active Role:</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as typeof role)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-white text-navy-900"
              >
                <option value="SUPER_ADMIN">Super Admin</option>
                <option value="PRINCIPAL">Principal</option>
                <option value="ADMISSION_ADMIN">Admission Admin</option>
                <option value="ACCOUNTS_ADMIN">Accounts Admin</option>
                <option value="CONTENT_ADMIN">Content Admin</option>
              </select>
            </div>
          </div>

          {/* Mobile/Tablet Tab Bar */}
          <div className="flex md:hidden gap-2 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  tab === item.id ? "bg-navy-900 text-white" : "bg-surface text-slate-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-6 max-w-6xl w-full">
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Enquiries (Demo)", value: enquiries.length },
                  { label: "Applications Submitted", value: applications.length },
                  { label: "Pending Review", value: applications.filter((a) => a.status === "UNDER_REVIEW").length },
                  { label: "Confirmed Admissions", value: applications.filter((a) => a.status === "ADMISSION_CONFIRMED").length },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="text-xs text-slate-500">{kpi.label}</div>
                    <div className="text-2xl font-bold text-navy-900 mt-1">{kpi.value}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h2 className="font-bold text-navy-900 mb-3">Quick Actions</h2>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => setTab("enquiries")} className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold cursor-pointer">
                    Manage Enquiries
                  </button>
                  <button type="button" onClick={() => setTab("applications")} className="px-4 py-2 rounded-xl bg-royal-700 text-white text-xs font-semibold cursor-pointer">
                    Review Applications
                  </button>
                  <button type="button" onClick={() => setTab("cms")} className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 text-xs font-bold cursor-pointer">
                    Upload Images & Edit CMS
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === "enquiries" && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface text-xs text-slate-600 uppercase">
                  <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Student</th>
                    <th className="p-4">Parent & Mobile</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enquiries.map((enq) => (
                    <tr key={enq.id}>
                      <td className="p-4 font-mono text-xs">{enq.enquiryCode}</td>
                      <td className="p-4 font-semibold text-navy-900">{enq.studentName}</td>
                      <td className="p-4 text-xs text-slate-600">{enq.parentName} • {enq.mobile}</td>
                      <td className="p-4 text-xs">{enq.applyingClass}</td>
                      <td className="p-4">
                        <select
                          value={enq.status}
                          onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 text-xs bg-white"
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="FOLLOW_UP_REQUIRED">FOLLOW_UP_REQUIRED</option>
                          <option value="VISIT_SCHEDULED">VISIT_SCHEDULED</option>
                          <option value="CONVERTED">CONVERTED</option>
                          <option value="CLOSED">CLOSED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "applications" && (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-mono text-slate-500">{app.applicationNumber}</div>
                      <h3 className="text-lg font-bold text-navy-900">{app.studentName}</h3>
                      <div className="text-xs text-slate-600">{app.applyingClass} • {app.medium} Medium • Father: {app.fatherName}</div>
                      {app.admissionNumber && (
                        <div className="mt-1 text-xs font-bold text-emerald-700">Student Admission No: {app.admissionNumber}</div>
                      )}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-royal-700/10 text-royal-700 text-xs font-bold">
                      {app.status.replace(/_/g, " ")}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => updateApplicationStatus(app.id, "APPROVED", "Approved by Principal.")}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Principal Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApplicationStatus(app.id, "REJECTED", "Application not approved.")}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => updateApplicationStatus(app.id, "ADMISSION_CONFIRMED", "Fee verified and admission confirmed.")}
                      className="px-3.5 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      Confirm Admission
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "fees" && (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-navy-900">{app.studentName} ({app.applicationNumber})</div>
                    <div className="text-xs text-slate-600">
                      Fee Status: <strong>{app.feeStatus}</strong>
                      {app.receiptNumber && ` • Receipt: ${app.receiptNumber}`}
                    </div>
                  </div>
                  {app.feeStatus !== "VERIFIED" ? (
                    <button
                      type="button"
                      onClick={() => verifyFee(app.id)}
                      className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 text-xs font-bold cursor-pointer"
                    >
                      Verify Payment & Issue Receipt
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <Download className="w-4 h-4" />
                      Receipt Issued ({app.receiptNumber})
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "cms" && (
            <div className="space-y-6">
              {/* Admission Availability */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <h2 className="font-bold text-navy-900">Admission & School Settings</h2>
                <label className="flex items-center justify-between p-4 rounded-xl bg-surface border border-slate-200 cursor-pointer">
                  <div>
                    <div className="font-semibold text-sm text-navy-900">Admissions Open ({INITIAL_SCHOOL_PROFILE.activeSession})</div>
                    <div className="text-xs text-slate-500">Toggle whether parents can submit new online applications.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={admissionsOpen}
                    onChange={(e) => setAdmissionsOpen(e.target.checked)}
                    className="w-5 h-5"
                  />
                </label>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Office Phone</label>
                    <input value={schoolPhone} onChange={(e) => setSchoolPhone(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Official Email</label>
                    <input value={schoolEmail} onChange={(e) => setSchoolEmail(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Principal&apos;s Message</label>
                    <textarea rows={3} value={principalMsg} onChange={(e) => setPrincipalMsg(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCmsSaved(true);
                    setTimeout(() => setCmsSaved(false), 3000);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-semibold cursor-pointer"
                >
                  {cmsSaved ? "Saved!" : "Save School Profile"}
                </button>
              </div>

              {/* Upload Gallery Images */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <h2 className="font-bold text-navy-900 flex items-center gap-2">
                  <Upload className="w-4 h-4 text-royal-700" />
                  Upload Gallery Photograph
                </h2>
                <form onSubmit={handleGalleryUpload} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Photo Title (e.g. Annual Sports Day)"
                      value={galleryTitle}
                      onChange={(e) => setGalleryTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                    <select
                      value={galleryCategory}
                      onChange={(e) => setGalleryCategory(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="Classroom">Classroom</option>
                      <option value="Activities">Activities</option>
                      <option value="Sports">Sports</option>
                      <option value="Celebrations">Celebrations</option>
                      <option value="Events">Events</option>
                      <option value="Campus">Campus</option>
                    </select>
                  </div>

                  <label className="flex items-center justify-center p-6 rounded-xl border-2 border-dashed border-slate-300 hover:bg-slate-50 cursor-pointer">
                    <div className="text-center space-y-1">
                      <Plus className="w-6 h-6 text-royal-700 mx-auto" />
                      <div className="text-xs font-semibold text-navy-900">
                        {galleryPreview ? "Image Selected (Click to change)" : "Click to select image (JPG, PNG, WebP)"}
                      </div>
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
                  </label>

                  {galleryPreview && (
                    <img src={galleryPreview} alt="Preview" className="h-32 rounded-xl object-cover border border-slate-200" />
                  )}

                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input type="checkbox" required checked={galleryConsent} onChange={(e) => setGalleryConsent(e.target.checked)} />
                    <span>Parent/guardian consent verified for publishing this photograph.</span>
                  </label>

                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-gold-500 text-navy-950 text-xs font-bold cursor-pointer">
                    Upload & Publish to Gallery
                  </button>
                </form>

                {uploadedGallery.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {uploadedGallery.map((item) => (
                      <div key={item.id} className="rounded-xl border border-slate-200 overflow-hidden">
                        <img src={item.previewUrl} alt={item.title} className="h-28 w-full object-cover" />
                        <div className="p-2 text-xs font-semibold text-navy-900 truncate">{item.title}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Faculty Management */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <h2 className="font-bold text-navy-900">Faculty Profiles (Publish to /faculty)</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!facName || !facDesignation) return;
                    const next: FacultyMember[] = [
                      {
                        id: `fac-${Date.now()}`,
                        name: facName,
                        designation: facDesignation,
                        subject: facSubject,
                        qualification: facQualification,
                        photoUrl: facPhoto,
                        isPublished: true,
                      },
                      ...facultyList,
                    ];
                    setFacultyList(next);
                    saveFaculty(next);
                    setFacName("");
                    setFacDesignation("");
                    setFacSubject("");
                    setFacQualification("");
                    setFacPhoto(undefined);
                  }}
                  className="grid sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Teacher Name *" value={facName} onChange={(e) => setFacName(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Designation (e.g. Preschool Educator) *" value={facDesignation} onChange={(e) => setFacDesignation(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Subject / Area" value={facSubject} onChange={(e) => setFacSubject(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Qualification" value={facQualification} onChange={(e) => setFacQualification(e.target.value)} className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setFacPhoto(URL.createObjectURL(f));
                      }}
                      className="text-xs text-slate-600"
                    />
                    <button type="submit" className="px-5 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold cursor-pointer">
                      Add &amp; Publish Teacher
                    </button>
                  </div>
                </form>

                {facultyList.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    {facultyList.map((f) => (
                      <div key={f.id} className="flex items-center justify-between p-3 rounded-xl bg-surface text-xs">
                        <div>
                          <strong className="text-navy-900">{f.name}</strong> — {f.designation}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const next = facultyList.filter((item) => item.id !== f.id);
                            setFacultyList(next);
                            saveFaculty(next);
                          }}
                          className="text-rose-600 font-semibold cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2 text-sm text-slate-600">
              <h2 className="font-bold text-navy-900">Role-Based Access & Audit</h2>
              <p>Current simulated role: <strong>{role}</strong>. In production, Supabase Auth + PostgreSQL RLS enforces these permissions server-side.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
