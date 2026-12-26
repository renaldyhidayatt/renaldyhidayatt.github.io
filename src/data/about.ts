import {
  Activity,
  Binary,
  BookOpen,
  Brain,
  Cloud,
  Cpu,
  Database,
  Terminal,
  Zap,
} from "@lucide/svelte";
import type { Component } from "svelte";

// Observable, grounded metrics
export const STATS = [
  { value: "78+", label: "Projects & Repos", desc: "Backend, systems & experiments" },
  { value: "20+", label: "Case Studies", desc: "Architecture notes & benchmarks" },
  { value: "5", label: "Core Languages", desc: "Go, Rust, Java, C & TypeScript" },
  { value: "100%", label: "Public & Open Source", desc: "Documented repos & blueprints" },
];

// Concise Profile Details
export const PROFILE_SUMMARY = [
  {
    title: "Target Roles",
    content:
      "Junior Backend Engineer • Systems Engineer • Software Engineer (Go / Rust / Java)",
  },
  {
    title: "Primary Technologies",
    content:
      "Go (Golang), Rust, Java (Spring Boot / Quarkus), C (eBPF), PostgreSQL (SQLC), Apache Kafka, Docker",
  },
  {
    title: "Key Areas of Interest",
    content:
      "Distributed messaging (Kafka/RabbitMQ), transactional outbox patterns, eBPF telemetry, and systems programming",
  },
  {
    title: "Current Status",
    content:
      "Recent graduate looking for full-time junior engineering opportunities • Open to Remote, Hybrid, or On-site",
  },
];

// Engineering Approach
export const LEARNING_PILLARS = [
  {
    area: "Systems & Low-Level Concepts",
    focus: "Understanding the Layers Underneath",
    description:
      "I enjoy understanding what happens below the framework abstraction. I've spent time exploring Linux kernel tracepoints, eBPF ring buffers, and memory management in C and Rust.",
  },
  {
    area: "Data Consistency & Messaging",
    focus: "Practicing Resilient Patterns",
    description:
      "Studying common distributed systems patterns by implementing transactional outbox patterns, Kafka consumer groups, idempotency handling, and concurrency primitives in Go.",
  },
  {
    area: "Applied AI & Foundations",
    focus: "Building to Learn Mechanisms",
    description:
      "To better understand modern machine learning architectures, I implemented a GPT-style transformer from scratch in pure Rust and built a small MLOps drift monitoring pipeline.",
  },
  {
    area: "Observability & SRE Stack",
    focus: "Practicing Production Patterns",
    description:
      "Practicing observability and reliability patterns commonly used in production systems, such as OpenTelemetry instrumentation, Jaeger tracing, Prometheus metrics, and circuit breakers.",
  },
];

export type CorePillar = {
  title: string;
  badge: string;
  icon: Component;
  headline: string;
  description: string;
  proofPoints: string[];
  link: string;
};

// 4 Core Exploration Pillars
export const CORE_PILLARS: CorePillar[] = [
  {
    title: "Microservices & Distributed Patterns",
    badge: "Backend",
    icon: Cpu,
    headline: "Asynchronous messaging and service communication",
    description:
      "Implemented multi-service architectures across Go, Rust (Axum), and Java (Quarkus/Spring). Explored asynchronous event streaming with Kafka and RabbitMQ, along with structured gRPC contracts.",
    proofPoints: [
      "Event decoupling with Apache Kafka and RabbitMQ",
      "Service implementations in Go, Rust (Axum), and Quarkus",
      "Practiced Outbox and Saga patterns for distributed transactions",
      "Type-safe persistence using SQLC and PostgreSQL",
    ],
    link: "/portfolio/microservice-ecommerce",
  },
  {
    title: "Kernel-Level Network Telemetry",
    badge: "Linux & Systems",
    icon: Binary,
    headline: "Exploring low-overhead OS-level observability",
    description:
      "Explored kernel-level network telemetry using eBPF kprobes and ring buffers in Linux C, learning how modern tools capture DNS and socket metrics without modifying user-space applications.",
    proofPoints: [
      "eBPF kprobes and tracepoints written in Linux C",
      "Streaming kernel event payloads through BPF ring buffers",
      "Capturing and parsing DNS traffic at the socket level",
      "Understanding Linux kernel tracing and memory boundaries",
    ],
    link: "/portfolio/ebpf-dns-network-monitoring",
  },
  {
    title: "Machine Learning & Foundations",
    badge: "Applied ML",
    icon: Brain,
    headline: "Studying architectures through hands-on implementation",
    description:
      "Built SanEdgeGPT in pure Rust to learn transformer mechanics, attention layers, and matrix calculations directly. Explored MLOps workflows by setting up automated feature drift monitoring.",
    proofPoints: [
      "SanEdgeGPT: Self-implemented transformer model in Rust",
      "Experiment tracking workflow with MLflow and ONNX runtime",
      "Population Stability Index (PSI) feature drift detector",
      "Modular services for AI-assisted workflows in the Piero project",
    ],
    link: "/portfolio/sanedgegpt",
  },
  {
    title: "Technical Writing & Architecture Notes",
    badge: "Research & Writing",
    icon: BookOpen,
    headline: "Documenting findings, tradeoffs, and system breakdowns",
    description:
      "Writing technical articles has been an essential part of my learning process. I document what I discover about Go concurrency, relational database schemas, and message broker comparisons.",
    proofPoints: [
      "Breakdowns of Go concurrency patterns and synchronization primitives",
      "Case studies on relational schemas (Airport and Booking systems)",
      "Tradeoff comparisons between NATS, RabbitMQ, and Kafka",
      "20+ written articles and technical breakdowns published on my blog",
    ],
    link: "/blog",
  },
];

// Selected portfolio projects
export const SELECTED_PROJECTS = [
  {
    title: "Piero ERP & Cloud Lab",
    tag: "Modular Backend",
    stat: "Modular Setup",
    description:
      "Experimental ERP platform exploring AI-assisted workflows, runtime analysis, modular services, and cloud-like development environments.",
    link: "/portfolio/piero-erp-ai",
  },
  {
    title: "SanEdgeGPT: Transformer in Rust",
    tag: "Systems & ML",
    stat: "Pure Rust",
    description:
      "Implemented a generative transformer model from scratch in Rust without external machine learning frameworks to study core neural network mechanics.",
    link: "/portfolio/sanedgegpt",
  },
  {
    title: "eBPF DNS Network Monitor",
    tag: "Linux Kernel",
    stat: "Kernel C",
    description:
      "Explored low-overhead network telemetry using eBPF kprobes and ring buffers in Linux C to monitor DNS packet queries.",
    link: "/portfolio/ebpf-dns-network-monitoring",
  },
  {
    title: "Fraud Detection MLOps Pipeline",
    tag: "ML & Data",
    stat: "PSI Monitoring",
    description:
      "End-to-end machine learning project exploring experiment tracking with MLflow, ONNX inference, and automated data drift monitoring.",
    link: "/portfolio/fraud-detection-mlops",
  },
];

export type SkillCategory = {
  title: string;
  icon: Component;
  description: string;
  skills: string[];
};

// Tech stack
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages Practiced",
    icon: Terminal,
    description: "Languages used across my projects and learning experiments.",
    skills: [
      "Go (Golang)",
      "Rust (2024)",
      "Java (JVM)",
      "C (Kernel / eBPF)",
      "Python",
      "TypeScript",
      "Node.js",
    ],
  },
  {
    title: "Backend & API Protocols",
    icon: Cpu,
    description: "Frameworks and protocols explored in various architectures.",
    skills: [
      "gRPC / Protobuf",
      "Echo & Chi (Go)",
      "Axum (Rust)",
      "Quarkus & Spring Boot",
      "GraphQL",
      "FastAPI",
      "NestJS",
    ],
  },
  {
    title: "Messaging & Streaming",
    icon: Zap,
    description: "Event-driven asynchronous communication mechanisms.",
    skills: [
      "Apache Kafka",
      "RabbitMQ",
      "NATS",
      "Transactional Outbox",
      "Event-Driven Patterns",
    ],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    description: "Relational persistence, migrations, and caching layers.",
    skills: [
      "PostgreSQL",
      "Redis",
      "SQLC (Type-Safe)",
      "GORM / Sea-ORM",
      "Goose Migrations",
      "SQLite",
    ],
  },
  {
    title: "Observability & Telemetry",
    icon: Activity,
    description: "Patterns practiced to gain visibility into running services.",
    skills: [
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Jaeger Tracing",
      "Loki",
      "Rate Limiting",
    ],
  },
  {
    title: "Systems & Low-Level",
    icon: Binary,
    description: "Explorations into operating system interfaces and tracing.",
    skills: [
      "eBPF (BPF Syscall)",
      "Linux Kernel Tracing",
      "Ring Buffers",
      "Raw Sockets",
    ],
  },
  {
    title: "Containerization & Tools",
    icon: Cloud,
    description: "Tooling used to containerize and test projects locally.",
    skills: [
      "Docker & Compose",
      "Kubernetes (Minikube)",
      "NGINX",
      "Linux CLI",
      "Git / GitHub",
    ],
  },
  {
    title: "Applied Machine Learning",
    icon: Brain,
    description: "Projects built to explore ML workflows and model fundamentals.",
    skills: [
      "Rust ML from scratch",
      "MLflow",
      "ONNX Runtime",
      "PSI Feature Drift",
      "Scikit-Learn",
    ],
  },
];
