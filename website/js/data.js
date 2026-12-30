/* ==========================================================================
   KindBridge — Sample Data & Local Session Helper
   All entries below are sample preview data aligned with the organisation's
   Education Support and Sports Support focus areas.
   Session and profile updates persist in browser localStorage only.
   ========================================================================== */

window.SULAM_DATA = {
  defaultBeneficiary: {
    fullName: "Amir Hassan",
    email: "amir.hassan@example.org",
    role: "beneficiary",
    roleLabel: "Beneficiary",
    phone: "Not provided",
    location: "Community area"
  },

  defaultVolunteer: {
    fullName: "Nur Aina Rahman",
    email: "aina.rahman@example.org",
    role: "volunteer",
    roleLabel: "Volunteer",
    phone: "Not provided",
    location: "Community area"
  },

  beneficiaryRequests: [
    {
      id: "REQ-E01",
      title: "Learning materials support request",
      category: "Education Support",
      categoryKey: "education",
      submittedDate: "18 Dec 2026",
      status: "Under Review",
      statusKey: "review",
      summary: "Request for workbooks and basic study materials for a secondary-level student.",
      nextStep: "A coordinator will review eligibility and update the request status."
    },
    {
      id: "REQ-E02",
      title: "School supplies assistance request",
      category: "Education Support",
      categoryKey: "education",
      submittedDate: "10 Dec 2026",
      status: "Approved",
      statusKey: "approved",
      summary: "Request for notebooks, stationery, and revision guides for the upcoming term.",
      nextStep: "Collection details will be shared once scheduled by the coordinator."
    },
    {
      id: "REQ-S01",
      title: "Sports equipment support request",
      category: "Sports Support",
      categoryKey: "sports",
      submittedDate: "22 Dec 2026",
      status: "Pending",
      statusKey: "pending",
      summary: "Request for shared youth training gear for a local community sports group.",
      nextStep: "Waiting for initial review by the programme coordinator."
    },
    {
      id: "REQ-S02",
      title: "Youth sports clinic participation",
      category: "Sports Support",
      categoryKey: "sports",
      submittedDate: "02 Dec 2026",
      status: "Completed",
      statusKey: "completed",
      summary: "Completed participation in a weekend community sports session.",
      nextStep: "You may share feedback through the KindBridge Feedback form."
    }
  ],

  volunteerActivities: [
    {
      id: "ACT-E01",
      title: "Education support tutoring session",
      category: "Education Support",
      categoryKey: "education",
      date: "04 Jan 2027",
      time: "09:30 AM – 12:30 PM",
      hours: 3,
      location: "Community Learning Hall",
      status: "Upcoming",
      statusKey: "upcoming",
      summary: "Weekend session helping students review core school subjects.",
      notes: "Arrive 15 minutes early for briefing with the session coordinator."
    },
    {
      id: "ACT-S01",
      title: "Community sports equipment check",
      category: "Sports Support",
      categoryKey: "sports",
      date: "11 Jan 2027",
      time: "08:30 AM – 10:30 AM",
      hours: 2,
      location: "District Sports Field",
      status: "Upcoming",
      statusKey: "upcoming",
      summary: "Preparation activity to sort and verify shared sports equipment.",
      notes: "Comfortable sportswear is recommended."
    },
    {
      id: "ACT-E02",
      title: "Learning materials sorting & packing",
      category: "Education Support",
      categoryKey: "education",
      date: "14 Dec 2026",
      time: "02:00 PM – 06:00 PM",
      hours: 4,
      location: "Partner Store Room",
      status: "Completed",
      statusKey: "completed",
      summary: "Organizing school supplies and reading kits for distribution.",
      notes: "Thank you for supporting the education outreach effort."
    },
    {
      id: "ACT-S02",
      title: "Community sports activity support",
      category: "Sports Support",
      categoryKey: "sports",
      date: "06 Dec 2026",
      time: "08:00 AM – 11:00 AM",
      hours: 3,
      location: "Community Court",
      status: "Completed",
      statusKey: "completed",
      summary: "Assisting coaches during a weekend youth sports morning.",
      notes: "Activity completed successfully."
    }
  ],

  groupModules: {
    home: {
      title: "KindBridge Home",
      body: "The public Community Landing page will open here when all KindBridge modules are connected.",
      note: "This preview currently focuses on Account Access, Beneficiary Dashboard, and Volunteer Dashboard."
    },
    impact: {
      title: "About Us & Impact",
      body: "The About Us and Community Impact Overview page will open here when all KindBridge modules are connected.",
      note: "Use the navigation bar to return to your active dashboard."
    },
    requests: {
      title: "Assistance Requests Catalog",
      body: "The full searchable Assistance Requests Catalog (with category, location, and urgency filters) will open here in the integrated KindBridge platform.",
      note: "You can browse and filter the current education and sports entries directly in this dashboard."
    },
    submitRequest: {
      title: "Submit a New Request",
      body: "The Beneficiary Request Submission Form will open here in the integrated KindBridge platform.",
      note: "Existing education and sports requests remain viewable in your dashboard table."
    }
  },

  getSession(expectedRole) {
    try {
      const raw = localStorage.getItem("kindbridge_demo_user");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (!expectedRole || parsed.role === expectedRole)) {
          return parsed;
        }
      }
    } catch (_) {
      // Ignore storage errors in restricted browsing contexts
    }
    return expectedRole === "volunteer"
      ? { ...this.defaultVolunteer }
      : { ...this.defaultBeneficiary };
  },

  saveSession(user) {
    try {
      localStorage.setItem("kindbridge_demo_user", JSON.stringify(user));
    } catch (_) {
      // Ignore storage errors
    }
  },

  clearSession() {
    try {
      localStorage.removeItem("kindbridge_demo_user");
    } catch (_) {
      // Ignore storage errors
    }
  },

  getInitials(name) {
    const parts = (name || "U").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  },

  getFirstName(name) {
    const clean = (name || "Member").trim();
    return clean.split(/\s+/)[0] || "Member";
  }
};
