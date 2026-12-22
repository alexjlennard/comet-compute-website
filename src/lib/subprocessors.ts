export const PRIVACY_EMAIL = "privacy@cometcloud.com";
export const LEGAL_ENTITY = "Comet SPV 1, LLLP";
export const LEGAL_EFFECTIVE_DATE = "December 1, 2026";

export interface Subprocessor {
  name: string;
  purpose: string;
  /** What the company can reach: systems, media or personal data */
  access: string;
  entityLocation: string;
  processingLocation: string;
  privacy: { label: string; href: string };
}

export const subprocessors: Subprocessor[] = [
  {
    name: "Csquare, Inc.",
    purpose: "Colocation: space, power, cooling and physical security",
    access:
      "Physical access to the data halls; no logical access to systems. Collects identity, contact, access-record and biometric data from people entering its facilities",
    entityLocation: "United States",
    processingLocation: "Waltham, Massachusetts; Fort Worth, Texas",
    privacy: {
      label: "Privacy policy",
      href: "https://csquare.com/privacy/privacy-policy",
    },
  },
  {
    name: "Andromeda Cluster, Inc.",
    purpose:
      "Cluster monitoring, health checks, diagnostics, technical support and incident triage",
    access:
      "Remote access to monitor the cluster; monitoring agents on GPU nodes",
    entityLocation: "United States",
    processingLocation: "San Francisco, California",
    privacy: {
      label: "Privacy policy",
      href: "https://andromeda.ai/privacy",
    },
  },
  {
    name: "Lenovo Global Technology (United States) Inc.",
    purpose: "Server installation, warranty repair and parts replacement",
    access:
      "On-site access to servers and BMCs during service; handles replaced parts",
    entityLocation: "United States",
    processingLocation: "BOS1 and DFW1, on site and by remote access",
    privacy: {
      label: "Privacy statement",
      href: "https://www.lenovo.com/us/en/privacy/",
    },
  },
  {
    name: "DataDirect Networks, Inc.",
    purpose: "Storage system installation, support and repair",
    access: "On-site and remote access to storage appliances",
    entityLocation: "United States",
    processingLocation: "BOS1 and DFW1, on site and by remote access",
    privacy: {
      label: "Privacy policy",
      href: "https://www.ddn.com/privacy-policy/",
    },
  },
  {
    name: "NVIDIA Corporation",
    purpose:
      "GPU and network hardware and software support, installation and parts replacement",
    access: "Access to GPU and network systems during installation and support",
    entityLocation: "United States",
    processingLocation: "BOS1 and DFW1, on site and by remote access",
    privacy: {
      label: "Privacy policy",
      href: "https://www.nvidia.com/en-us/about-nvidia/privacy-policy/",
    },
  },
  {
    name: "CDW Direct, LLC",
    purpose: "Installation, cabling and on-site technical services",
    access: "Physical access to equipment at our sites",
    entityLocation: "United States",
    processingLocation: "BOS1 and DFW1, on site",
    privacy: {
      label: "Privacy notice",
      href: "https://www.cdw.com/content/cdw/en/terms-conditions/privacy-notice.html",
    },
  },
  {
    name: "Netris, Inc.",
    purpose: "Network fabric automation software and support",
    access: "Remote support access to network fabric controllers",
    entityLocation: "United States",
    processingLocation:
      "BOS1 and DFW1 (controller software runs on our servers), with remote support access",
    privacy: {
      label: "Legal agreements",
      href: "https://netris.io/agreements",
    },
  },
  {
    name: "Megaport (USA) Inc.",
    purpose: "Internet transit for cluster traffic",
    access:
      "Carries network traffic to and from the clusters; no access to systems",
    entityLocation: "United States",
    processingLocation: "United States",
    privacy: {
      label: "Privacy policy",
      href: "https://www.megaport.com/legal/privacy-policy/",
    },
  },
  {
    name: "Tailscale US Inc.",
    purpose: "Encrypted remote access for Comet staff to management networks",
    access:
      "Traffic is end-to-end encrypted; Tailscale receives device metadata and connection logs, not traffic content",
    entityLocation: "United States",
    processingLocation: "United States and European Economic Area",
    privacy: {
      label: "Privacy policy",
      href: "https://tailscale.com/privacy-policy",
    },
  },
  {
    name: "Amazon Web Services, Inc.",
    purpose:
      "Hosting for the customer console, infrastructure monitoring, audit logs and support ticketing",
    access:
      "Console account details (name, email), access logs (IP addresses), infrastructure telemetry and support tickets. No Customer Content",
    entityLocation: "United States",
    processingLocation: "US East (Ohio)",
    privacy: {
      label: "Privacy notice",
      href: "https://aws.amazon.com/privacy/",
    },
  },
  {
    name: "Google LLC (Google Workspace)",
    purpose: "Business email, documents and staff sign-in",
    access: "Customer staff contact details and correspondence",
    entityLocation: "United States",
    processingLocation: "Google data centers worldwide",
    privacy: {
      label: "Privacy notice",
      href: "https://cloud.google.com/terms/cloud-privacy-notice",
    },
  },
];

/** Shown in the change log on /sub-processors, newest first. */
export const subprocessorChanges = [
  { date: LEGAL_EFFECTIVE_DATE, change: "List takes effect" },
];
