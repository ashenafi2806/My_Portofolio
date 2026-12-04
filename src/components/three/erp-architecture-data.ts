export type ErpLayerId = "clients" | "api" | "services" | "database";

export interface ErpLayerSpec {
  id: ErpLayerId;
  order: string;
  title: string;
  shortTitle: string;
  stack: string;
  role: string;
}

export const ERP_LAYERS: ErpLayerSpec[] = [
  {
    id: "clients",
    order: "01",
    title: "Clients Layer",
    shortTitle: "Clients",
    stack: "Next.js Web Admin · Flutter Floor App",
    role: "Role-scoped Next.js web portal for factory managers paired with a Flutter + Firebase floor app for supervisors.",
  },
  {
    id: "api",
    order: "02",
    title: "API & RBAC Gateway",
    shortTitle: "API & RBAC",
    stack: "NestJS REST API · JWT · RBAC Guards",
    role: "Validates requests, enforces granular role-based access control, and exposes modular REST endpoints.",
  },
  {
    id: "services",
    order: "03",
    title: "Factory Services",
    shortTitle: "Services",
    stack: "Production · Inventory · QA · Attendance & Leave",
    role: "Coordinates department workflows across production tracking, stock movement, QA checks, and leave approvals.",
  },
  {
    id: "database",
    order: "04",
    title: "Data & Caching Layer",
    shortTitle: "Database",
    stack: "Prisma ORM · MySQL/MariaDB · Redis",
    role: "Persists relational enterprise records with Prisma schemas while Redis caches hot operational reads.",
  },
];
