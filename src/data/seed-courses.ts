// Sample courses so the platform is usable on day one. [PLACEHOLDER] Lesson videos are not uploaded yet:
// the owner adds real videos/notes in /admin/courses. Price is in rupees (stored 19; the site shows "₹x" while PRICE_PLACEHOLDER is on).
export type SeedLesson = { title: string; kind: "video" | "text"; video_url: string | null; body_md: string; duration_min: number; is_preview: boolean };
export type SeedCourse = {
  slug: string; title: string; subtitle: string; description_md: string; level: string; category: string;
  price_inr: number; hours: number; outcomes: string[]; requirements: string[]; instructor_name: string; instructor_role: string; lessons: SeedLesson[];
};

const todo = "**[PLACEHOLDER]** The video for this lesson has not been uploaded yet. The admin can add it from the course editor in `/admin/courses`.";
const L = (title: string, duration_min: number, body_md = todo, is_preview = false): SeedLesson => ({
  title, kind: body_md === todo ? "video" : "text", video_url: null, body_md, duration_min, is_preview,
});

export const seedCourses: SeedCourse[] = [
  {
    slug: "linux-administration-l1-to-l2",
    title: "Linux Administration: L1 to L2",
    subtitle: "The practical skills that move you from following runbooks to writing them.",
    description_md:
      "A hands-on path for L1 Linux admins who want to step up. You will go deeper on systemd, storage and networking, then automate with Bash and Ansible, and learn to use AI assistants safely.\n\n*Sample course: lesson videos are added by the Dyota team.*",
    level: "Beginner to intermediate", category: "Linux", price_inr: 19, hours: 6,
    outcomes: ["Diagnose slow, full and flapping systems", "Manage services and logs with systemd", "Work with LVM and filesystems safely", "Triage network problems from the shell", "Automate repeat work with Bash and Ansible", "Use AI assistants without risking production"],
    requirements: ["Basic Linux command-line use", "A free VM or WSL for the labs"],
    instructor_name: "Nitin Kumar", instructor_role: "Dyota Infotech",
    lessons: [
      L("What an L2 actually owns", 8,
        "## What an L2 actually owns\n\nL1 follows the runbook. L2 is who the runbook escalates to, and who writes the next one.\n\n**Your job changes in four ways**\n\n1. You diagnose things nobody has documented yet.\n2. You make changes safely, with a rollback.\n3. You remove recurring causes instead of closing recurring tickets.\n4. You write it down so L1 can handle it next time.\n\n**Exercise:** list the five tickets you closed most often this month. For each, write one sentence on what would make it stop happening.", true),
      L("Users, permissions and sudo done right", 14,
        "## Least privilege in practice\n\nUse groups, not individual grants. Edit sudoers only with `visudo`, and prefer drop-in files in `/etc/sudoers.d/`.\n\n```bash\n# allow the ops group to restart one service, nothing else\n%ops ALL=(root) NOPASSWD: /usr/bin/systemctl restart nginx\n```\n\nCheck what a user can do with `sudo -l -U alice`. Review `id`, `getfacl` and `umask` when permissions look right but access still fails.", true),
      L("systemd: services, timers and logs", 18),
      L("Disk, LVM and filesystems", 20),
      L("Networking triage from the command line", 18),
      L("Bash scripting for repeatable fixes", 22),
      L("Ansible: your first playbook and role", 25),
      L("Using AI safely as an admin", 12),
    ],
  },
  {
    slug: "aws-cloud-foundations",
    title: "AWS Cloud Foundations for Sysadmins",
    subtitle: "Run Linux on AWS: networking, IAM, storage and backups, explained for people who already know servers.",
    description_md: "Map what you know about servers onto AWS. EC2, VPC, IAM, EBS, S3 and CloudWatch, with a focus on running Linux workloads safely and cheaply.\n\n*Sample course: lesson videos are added by the Dyota team.*",
    level: "Beginner", category: "Cloud", price_inr: 19, hours: 5,
    outcomes: ["Launch and secure EC2 instances", "Design a simple VPC", "Write least-privilege IAM policies", "Back up and monitor workloads", "Keep an eye on cost"],
    requirements: ["Basic Linux", "A free-tier AWS account"],
    instructor_name: "Dyota Infotech", instructor_role: "Cloud team",
    lessons: [
      L("The cloud mapped to what you know", 10,
        "## Servers, but rented by the second\n\n| On premises | AWS |\n|---|---|\n| Server | EC2 instance |\n| Switch, VLAN | VPC, subnet |\n| Firewall rule | Security group, NACL |\n| SAN volume | EBS |\n| File/object store | S3 |\n| Active Directory groups | IAM |\n\nThe shared-responsibility idea: AWS secures the platform, you secure what you put on it.", true),
      L("EC2, AMIs and key pairs", 16),
      L("VPC, subnets and security groups", 22),
      L("IAM: users, roles and policies", 20),
      L("Storage: EBS, S3 and backups", 18),
      L("Monitoring and cost control", 14),
    ],
  },
  {
    slug: "devops-essentials",
    title: "DevOps Essentials: Git, CI/CD and Containers",
    subtitle: "Ship changes with a pipeline instead of by hand.",
    description_md: "Git workflows, building and running containers, and a first CI/CD pipeline, taught with small labs you can repeat.\n\n*Sample course: lesson videos are added by the Dyota team.*",
    level: "Beginner to intermediate", category: "DevOps", price_inr: 19, hours: 5,
    outcomes: ["Use Git branches and pull requests", "Write and run a Dockerfile", "Build a basic CI pipeline", "Deploy and roll back safely"],
    requirements: ["Comfort with the command line"],
    instructor_name: "Dyota Infotech", instructor_role: "DevOps team",
    lessons: [
      L("Why DevOps: shorter feedback loops", 8,
        "## The point of DevOps\n\nDevOps is a way of working that shortens the distance between *writing a change* and *knowing it works in production*.\n\nThe loop: **plan → code → build → test → release → deploy → operate → monitor**, and then back again. Each tool you will learn in this course covers one step.", true),
      L("Git workflows that scale", 16),
      L("Containers and Dockerfiles", 22),
      L("Your first CI pipeline", 22),
      L("Deploy, observe, roll back", 18),
    ],
  },
];

const C = (slug: string, title: string, subtitle: string, category: string, level: string, hours: number, outcomes: string[], requirements: string[], lessons: SeedLesson[], inst = "Dyota Infotech", role = "Training team"): SeedCourse => ({
  slug, title, subtitle, description_md: `${subtitle}\n\n*Sample course: lesson videos are added by the Dyota team.*`, level, category, price_inr: 19, hours, outcomes, requirements, instructor_name: inst, instructor_role: role, lessons,
});
const intro = (title: string, text: string) => L(title, 8, `## ${title}\n\n${text}`, true);

export const moreCourses: SeedCourse[] = [
  C("python-for-sysadmins", "Python for Sysadmins", "Automate the boring parts of your job with small, safe scripts.", "Programming", "Beginner", 6,
    ["Read and write everyday Python", "Parse logs and files", "Call APIs and handle errors", "Schedule and test your scripts"], ["Basic command line"],
    [intro("Why Python for operations", "Python turns a 30-minute manual check into a script that runs in seconds. We start with the few language features you will use every day."), L("Variables, lists and loops", 18), L("Files, logs and regular expressions", 22), L("Talking to APIs with requests", 20), L("Errors, logging and tests", 18), L("Packaging a script for your team", 14)]),
  C("kubernetes-first-steps", "Kubernetes: First Steps", "Pods, deployments and services explained with a cluster you build yourself.", "Cloud", "Intermediate", 7,
    ["Explain how Kubernetes works", "Deploy and expose an app", "Read pod logs and events", "Roll out and roll back safely"], ["Containers basics", "Linux command line"],
    [intro("What problem Kubernetes solves", "Containers made apps portable. Kubernetes keeps many of them running, healthy and reachable. This lesson maps the moving parts on one page."), L("Pods, deployments and replica sets", 24), L("Services and ingress", 22), L("ConfigMaps, secrets and storage", 20), L("Debugging a broken pod", 22), L("Rolling updates and rollbacks", 16)]),
  C("cybersecurity-fundamentals", "Cybersecurity Fundamentals", "The threats, the controls and the habits that keep systems safe.", "Security", "Beginner", 5,
    ["Describe common attacks", "Harden a Linux server", "Manage keys and passwords", "Respond to a simple incident"], ["None"],
    [intro("How attackers think", "Most breaches start with something ordinary: a reused password, an unpatched service, an open port. Learn the common paths so you can close them."), L("Passwords, keys and MFA", 16), L("Patching and hardening a server", 22), L("Network exposure and firewalls", 20), L("Logs, detection and first response", 18)]),
  C("networking-essentials", "Networking Essentials", "IP, DNS, routing and troubleshooting, without the jargon.", "Networking", "Beginner", 6,
    ["Explain IP addressing and subnets", "Trace a DNS lookup", "Use ping, traceroute and tcpdump", "Read a simple network diagram"], ["None"],
    [intro("A packet's journey", "Follow one web request from your laptop to a server and back. Every later lesson zooms into one step of that trip."), L("IP addresses and subnets", 22), L("DNS from end to end", 18), L("Routing and NAT", 20), L("Troubleshooting with command-line tools", 24), L("Firewalls and VPNs", 16)]),
  C("ansible-automation", "Ansible Automation", "Turn manual server changes into repeatable playbooks and roles.", "DevOps", "Intermediate", 6,
    ["Write idempotent playbooks", "Organise work into roles", "Use inventories and variables", "Test changes safely"], ["Linux administration basics"],
    [intro("Why configuration as code", "If you do something to more than three servers by hand, it should be code. Ansible is the gentlest way to start."), L("Inventories and ad-hoc commands", 16), L("Your first playbook", 22), L("Variables, templates and handlers", 22), L("Roles and project layout", 20), L("Testing and safe rollouts", 18)]),
  C("ai-for-it-operations", "AI for IT Operations", "Use AI assistants to troubleshoot, document and automate, safely.", "AI", "Beginner", 4,
    ["Write prompts that get useful answers", "Review AI-written scripts for risk", "Draft runbooks and postmortems", "Know what never to paste"], ["Basic IT experience"],
    [intro("Assistant, not autopilot", "AI can explain a log or draft a script in seconds. It can also be confidently wrong. This lesson sets the ground rules we use throughout."), L("Prompting for troubleshooting", 16), L("Reviewing generated commands", 18), L("Documentation and runbooks", 14), L("Privacy, secrets and policy", 12)], "Nitin Kumar", "Dyota Infotech"),
];
seedCourses.push(...moreCourses);
