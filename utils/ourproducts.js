const ourProducts = [
  {
    id: "operations",
    name: "Business Operations",
    tagline: "Core systems for billing, scheduling, and resource control.",
    contents: [
      {
        id: 1,
        contentName: "Automated Billing Engine",
        description:
          "Subscription invoicing, multi-currency reconciliation, and real-time revenue telemetry engineered for zero-error finance teams.",
        src: "/products/billing.webp",
        tags: ["Fintech", "Invoicing", "Webhooks"],
      },
      {
        id: 2,
        contentName: "Smart Scheduling Platform",
        description:
          "Time-zone aware resource booking, automated reminders, and conflict-free calendar orchestration across distributed teams.",
        src: "/products/scheduling.webp",
        tags: ["Scheduling", "Calendar", "SaaS"],
      },
    ],
  },
  {
    id: "commerce",
    name: "Commerce & Supply",
    tagline: "High-velocity inventory and conversion tools built to scale.",
    contents: [
      {
        id: 3,
        contentName: "Stock & Inventory Cloud",
        description:
          "Multi-warehouse inventory tracking, low-stock forecasting, and instant barcode sync for modern retail and wholesale operations.",
        src: "/products/stock-management.webp",
        tags: ["Inventory", "ERP", "Real-time"],
      },
      {
        id: 4,
        contentName: "Dynamic Form & Lead Builder",
        description:
          "Conditional multi-step capture flows, CRM routing, and analytics designed to lift conversion rates without engineering bottlenecks.",
        src: "/products/form-builder.webp",
        tags: ["Conversion", "No-code", "Analytics"],
      },
    ],
  },
  {
    id: "workforce",
    name: "Talent & Workflows",
    tagline: "Streamlined hiring pipelines and operational workspaces.",
    contents: [
      {
        id: 5,
        contentName: "Job & Applicant Manager",
        description:
          "End-to-end hiring portal with structured candidate scorecards, interview scheduling, and collaborative team reviews.",
        src: "/products/job-manager.webp",
        tags: ["HR Tech", "Workflows", "Portal"],
      },
      {
        id: 6,
        contentName: "Unified Client Billing Portal",
        description:
          "Self-serve client workspace uniting project milestones, downloadable statements, and automated payment collection.",
        src: "/products/billing.webp",
        tags: ["Client Portal", "Payments", "Next.js"],
      },
    ],
  },
];

export default ourProducts;
