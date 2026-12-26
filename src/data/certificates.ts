import { ShieldCheck, ShieldAlert, Swords, Award, Brain, Network, Code, FileSearch, Shield } from "@lucide/svelte";

export type Certificate = {
    slug: string;
    file: string;
    title: string;
    issuer: string;
    year: string;
    description: string;
    icon: typeof Award;
};

export const CERTIFICATES: Certificate[] = [
    {
        slug: "blue-team-fundamentals",
        file: "blue-team_renaldyhidayat.pdf",
        title: "Certified Blue Team Fundamentals (BTF)",
        issuer: "CyberWarfare Labs",
        year: "2026",
        description:
            "Fundamental defensive security: monitoring, incident response, log analysis, and blue team operations workflow.",
        icon: ShieldCheck,
    },
    {
        slug: "cyber-security-analyst",
        file: "ethical-hacking.pdf",
        title: "Certified Cyber Security Analyst (C3SA)",
        issuer: "CyberWarfare Labs",
        year: "2026",
        description:
            "Analytical cybersecurity covering vulnerability assessment, ethical hacking methodology, and security analysis practice.",
        icon: ShieldAlert,
    },
    {
        slug: "cybersecurity-educator",
        file: "redteam.pdf",
        title: "Certified Cybersecurity Educator Professional (CCEP)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Recognition as a cybersecurity educator professional, covering offensive security teaching and red team fundamentals.",
        icon: Swords,
    },
    {
        slug: "certified-grc-professional",
        file: "cgrcp.pdf",
        title: "Certified GRC Professional (CGRCP)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Governance, Risk Management, and Compliance foundations: frameworks, risk assessment methodologies, and compliance strategies for modern organizations.",
        icon: Shield,
    },
    {
        slug: "certified-llm-security-expert",
        file: "cllmse.pdf",
        title: "Certified LLM Security Expert (CLLMSE)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Advanced hands-on certification covering Large Language Model vulnerabilities, OWASP Top 10 for LLMs, agent architectures, red-teaming with MITRE ATLAS, and AI defense pipelines.",
        icon: Brain,
    },
    {
        slug: "certified-llm-security-professional",
        file: "cllmsp.pdf",
        title: "Certified LLM Security Professional (CLLMSP)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Comprehensive knowledge of LLM risk governance, defense strategies, and secure LLM deployment across enterprise environments.",
        icon: Brain,
    },
    {
        slug: "certified-network-security-fundamentals",
        file: "cnsf.pdf",
        title: "Certified Network Security Fundamentals (CNSF)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Fundamentals of network protocols, traffic analysis, perimeter defense, and core security principles for network infrastructure.",
        icon: Network,
    },
    {
        slug: "certified-security-code-review-beginners",
        file: "cscrb.pdf",
        title: "Certified Security Code Review Beginners (CSCRB)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Practical secure coding principles and code review fundamentals: identifying vulnerabilities in source code for developers and security analysts.",
        icon: Code,
    },
    {
        slug: "certified-threat-intelligence-governance-analyst",
        file: "ctiga.pdf",
        title: "Certified Threat Intelligence & Governance Analyst (CTIGA)",
        issuer: "Red Team Leaders",
        year: "2026",
        description:
            "Designing, managing, and operationalizing threat intelligence programs aligned with governance, risk management, and strategic security objectives.",
        icon: FileSearch,
    },
    {
        slug: "ccna-switching-routing-wireless",
        file: "RenaldyHidayat-CN2AZY202201-certificate_cisco.pdf",
        title: "CCNA: Switching, Routing, and Wireless Essentials",
        issuer: "Cisco Networking Academy",
        year: "2023",
        description:
            "Second CCNA course: switching concepts, VLANs, routing protocols, and wireless network configuration.",
        icon: Award,
    },
    {
        slug: "ccna-introduction-networks",
        file: "RenaldyHidayat-CN1PMA202201-certificate-cisco.pdf",
        title: "CCNA: Introduction to Networks",
        issuer: "Cisco Networking Academy",
        year: "2022",
        description:
            "First CCNA course: networking fundamentals, IP addressing, basic router and switch configuration.",
        icon: Award,
    },
];

export const getCertificate = (slug?: string) =>
    CERTIFICATES.find((cert) => cert.slug === slug);

/** Absolute URL of the static PDF, built from the origin so the browser
 *  fetches the real file instead of handing the path to the router. */
export const certificateUrl = (cert: Certificate) =>
    new URL("sertifikat/" + cert.file, window.location.origin + "/").href;
