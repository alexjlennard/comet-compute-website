export const CAREERS_EMAIL = "careers@cometcloud.com";

export interface Role {
  slug: string;
  title: string;
  /** Functional area shown under the title */
  area: string;
  location: string;
  arrangement: string;
  /** Short summary for the roles list */
  listDescription: string;
  /** Bold one-line hook that opens the posting */
  hook: string;
  /** Intro paragraph */
  intro: string;
  /** "This role is for you if" bullets */
  forYou: string[];
  /** "What we promise you" bullets */
  promise: string[];
  /** SEO description */
  seo: string;
}

/** Each base role is posted once per hiring location. */
const locations = [
  { key: "boston", label: "Boston Metro, MA" },
  { key: "dallas-fort-worth", label: "Dallas-Fort Worth Metro, TX" },
];

const baseRoles: Omit<Role, "slug" | "location">[] = [
  {
    title: "Deployment Lead",
    area: "GPU Cluster Field Deployments",
    arrangement: "Travel required",
    listDescription:
      "Lead on-site cluster installs end to end, from the truck arriving to the moment the cluster first talks to the customer's network.",
    hook: "We tell customers a commissioning date in writing. And then we hit it.",
    intro:
      "When the trucks arrive and the racks land, someone has to own what happens next. That's this role. You lead our on-site deployments: the racking, the cabling, the power-on, the firmware, the moment the cluster first talks to the customer's network. You work alongside our senior deployment engineer and our vendor partners, and you set the pace and the quality bar for everyone on the floor.",
    forYou: [
      "You've built HPC or AI clusters with your own hands and want to build the biggest ones being deployed anywhere: GB300 NVL72, Quantum-3 XDR InfiniBand, liquid-cooled at densities most people have only read about.",
      "You're the person a crew naturally organizes around when the install gets complicated.",
      "You take pride in a rack where every cable is dressed, every port is mapped, and every label is right.",
      "You can hold your own in a Linux shell, a BMC console, and a conversation with the customer's network team, all in the same afternoon.",
    ],
    promise: [
      "No layer of process between you and the machines. You own your domain end to end.",
      "The newest NVIDIA hardware, deployed to the NVIDIA Cloud Partner reference architecture.",
      "Work where the result is physical, visible, and unambiguously yours.",
    ],
    seo: "Lead on-site GPU cluster deployments: racking, cabling, bring-up, and customer network integration for GB300 NVL72 rack-scale systems.",
  },
  {
    title: "Field Engineer",
    area: "GPU Cluster Deployment & Operations",
    arrangement: "On-site",
    listDescription:
      "Install crew during deployments, on-site engineer in steady state: break/fix, smart-hands, and component swaps on GB300-class racks.",
    hook: "Build them. Then keep them alive.",
    intro:
      "Most jobs make you choose: install crew or operations. Here you do both. When a new cluster lands, you're racking, cabling, and connecting nodes on the deployment team. When it's in production, you're the on-site engineer: swapping components safely under change control, running smart-hands for our remote engineers, and knowing your data center's ins and outs better than anyone.",
    forYou: [
      "You'd rather be on the floor with the hardware than watching it through a dashboard.",
      "You've done break/fix on production systems and understand why \"safely\" is the most important word in \"replace things safely.\"",
      "You have the basics (Linux, IP networking, BIOS/BMC) and want to go deep on GPU clusters, InfiniBand, and liquid cooling.",
      "You want a clear growth path: our field engineers become deployment leads and systems engineers.",
    ],
    promise: [
      "Hands on GB300/GB200 NVL72 rack-scale systems, hardware most engineers never touch.",
      "A lean team where what you report from the floor drives real engineering decisions.",
      "Training and growth on the newest NVIDIA platforms as the fleet scales.",
    ],
    seo: "Hands-on field engineering across the full life of a GPU cluster: deployment installs, break/fix, smart-hands, and liquid-cooled rack-scale systems.",
  },
  {
    title: "Cluster Operations Engineer",
    area: "MLOps & Orchestration",
    arrangement: "Hybrid or Remote",
    listDescription:
      "Own everything above the metal after handoff: Kubernetes and Slurm orchestration, the NVIDIA software stack, and the customer relationship.",
    hook: "A cluster that passes acceptance is the starting line, not the finish line.",
    intro:
      "Our customers get dedicated NVIDIA clusters and a named engineer who knows their workload, not a ticket queue. This is that engineer, for everything above the metal: Kubernetes and Slurm orchestration, the NVIDIA software stack, control plane health, and the customer relationship that turns \"here's what we're training\" into a cluster configured to do it well.",
    forYou: [
      "You've operated Kubernetes or Slurm in production and have opinions about scheduler policy.",
      "You want to run the NVIDIA toolchain (DCGM, Base Command Manager, NCCL) on the newest hardware NVIDIA makes.",
      "You like the customer side: onboarding an ML team, learning what they're building, and shaping the platform around it.",
      "You believe a control plane should be boring, monitored, and recoverable.",
    ],
    promise: [
      "Direct ownership, with no layer between you and the clusters or the customers on them.",
      "A fleet spanning GB300 NVL72 to H100, on Quantum-3 XDR InfiniBand, scaling toward 9,552 GPUs.",
      "Customers whose training runs you'll know by name.",
    ],
    seo: "Operate the platform layer of dedicated NVIDIA GPU clusters: Kubernetes and Slurm orchestration, the NVIDIA software stack, and customer onboarding.",
  },
];

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const roles: Role[] = locations.flatMap((loc) =>
  baseRoles.map((r) => ({
    ...r,
    slug: `${slugify(r.title)}-${loc.key}`,
    location: loc.label,
  }))
);

export function getRole(slug: string) {
  return roles.find((r) => r.slug === slug);
}

export function applyHref(role: Role) {
  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(
    `Application: ${role.title} (${role.location})`
  )}`;
}
