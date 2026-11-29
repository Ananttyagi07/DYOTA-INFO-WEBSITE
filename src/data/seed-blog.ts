// First blog post, written for the site launch. Admins add more from /admin/blog.
export type SeedPost = {
  slug: string; title: string; excerpt: string; cover_url: string | null; tags: string[];
  author_name: string; author_role: string; published_at: string; body_md: string;
};

const body = `
Most L1 Linux administrators wait for a promotion. The ones who get it usually stopped waiting about a year earlier and started doing a slightly different job. This post is about what that job looks like in 2027, and how to use AI to get there faster without becoming the person who pastes a destructive command into production.

## The short version

- **L1 closes tickets. L2 removes the cause of tickets.** If you fix the same disk-full alert every Monday, your manager sees a good L1. If you make it stop happening, they see an L2.
- **Depth beats breadth at first.** Be genuinely strong at Linux internals before you add three cloud certificates.
- **Automation is the clearest proof.** One script or Ansible role that saves the team hours every week is worth more than a certificate on its own.
- **AI is a multiplier, not a substitute.** It explains, drafts and speeds you up. You still own the blast radius.

## What actually changes between L1 and L2

L1 works from a runbook: follow the steps, escalate when the steps run out. L2 is the person the steps escalate *to*. That means you diagnose things nobody wrote down yet, and then you write them down.

In practice an L2 is expected to:

1. Troubleshoot beyond the checklist: slow I/O, memory pressure, a service that flaps, a mount that hangs.
2. Make safe changes: patching, kernel and package updates, user and sudo policy, with a rollback plan.
3. Automate repeat work instead of repeating it.
4. Read monitoring and logs well enough to find a cause, not only a symptom.
5. Document and teach, so L1 can handle it next time.

## The skill stack for 2027

### 1. Linux fundamentals, but deep

You should be able to explain, not just run, the following:

- Processes, signals, the scheduler, and what \`load average\` really tells you
- Memory: page cache, swap, the OOM killer, and how to read \`/proc/meminfo\`
- Storage: partitions, LVM, filesystems (ext4, XFS), \`iostat\`, inodes, and why \`df\` and \`du\` disagree
- Users, groups, file permissions, ACLs and \`sudo\` rules written with least privilege
- **systemd**: units, timers, dependencies, \`journalctl\` filtering, and why a service failed to start
- Networking from the command line: \`ip\`, \`ss\`, \`dig\`, \`tcpdump\`, routing, firewalld or nftables

### 2. Scripting you would show another engineer

Bash for glue and quick fixes. Python once the script needs structure, tests or an API. Keep scripts in Git, handle errors, and never assume the happy path.

### 3. Configuration management

If you do something to more than three servers by hand, it should be code. **Ansible** is the common starting point: idempotent playbooks, inventories, roles. Being able to say "I turned our patching steps into a playbook and cut the window from four hours to forty minutes" is a promotion sentence. (Measure your own numbers; do not borrow mine.)

### 4. Containers and a little Kubernetes

You do not need to become a platform engineer. You do need to read a Dockerfile, run and debug a container, understand images and volumes, and look at a pod's logs and events without panic.

### 5. Observability

Know what good looks like on a dashboard. Learn Prometheus and Grafana basics, structured logging, and how to write an alert that someone will thank you for instead of one they will mute.

### 6. One cloud, properly

Pick AWS, Azure or GCP and learn it well enough to run Linux there: instances, networking, IAM, storage, backups. One cloud in depth is worth more than three in name.

### 7. Security basics every admin owns

SSH hardening, key management, patch cadence, CIS-style baselines, auditd, and the habit of asking "who can reach this?" before opening a port.

## Where AI genuinely helps (and where it bites)

By 2027, assuming an AI assistant is part of your normal toolkit is reasonable. Use it well.

**Good uses**

- **Explain.** Paste a (sanitised) error or log excerpt and ask what it means and what to check next.
- **Draft.** First versions of Bash, Ansible tasks, systemd units, cron or timer definitions, and runbook text.
- **Translate.** Turn a one-liner into a documented script, or an old init script into a systemd unit.
- **Review.** Ask it to find bugs or unsafe assumptions in your script before you run it.
- **Learn.** Ask for a lab exercise, a quiz, or "explain this like I know ext4 but not XFS".

**The rules that keep you employed**

1. **Never paste secrets, keys, tokens, customer data or internal hostnames** into a public tool. Check your company's policy first.
2. **Read every command before you run it.** Models produce confident, plausible and sometimes wrong commands. \`rm\`, \`dd\`, \`chmod -R\`, \`iptables\` and anything with \`--force\` deserve extra suspicion.
3. **Try it on a test box first**, then staging, then production, with a rollback.
4. **Be able to explain the result** without the assistant. If you cannot, you did not learn it and you will not be trusted with the next change.

> The engineers who get promoted with AI are not the ones who type fastest. They are the ones whose changes are correct, reviewed and explained.

## How to make your promotion case

Your manager needs evidence, not enthusiasm. Start a simple file today and add to it every week.

1. **Tickets you removed**, not just closed: "Recurring disk alert on app01. Added log rotation and a cleanup timer. Zero repeats in 8 weeks."
2. **Automation you shipped:** link to the repo, say what it replaced, and estimate the time saved.
3. **Runbooks and postmortems you wrote.** A clear blameless write-up of an incident is a strong L2 signal.
4. **People you unblocked:** L1 colleagues who now handle something because of your doc.
5. **A certification that matches your work:** RHCSA or LFCS for Linux, then RHCE or an AWS associate-level cert. Treat them as proof of the skills above, not the goal.

Then ask directly: "What would you need to see from me to promote me to L2, and can we review that in three months?" A concrete answer gives you a target. A vague answer tells you something too.

## A 90-day plan

**Days 1–30: fix your foundations.** Pick the weakest of the topics in section 1 and build a lab (a free VM is enough). Break it on purpose and fix it. Start the evidence file.

**Days 31–60: automate one real thing.** Choose a task your team repeats and turn it into an Ansible role or a well-tested script. Get it reviewed. Document it.

**Days 61–90: own an outcome.** Take a recurring problem, find the root cause, fix it, and write the postmortem. Book the promotion conversation with your evidence in hand.

## Common mistakes

- Collecting certificates without hands-on practice
- Learning tools but not the Linux underneath them
- Letting AI write what you cannot explain
- Automating without testing or a rollback
- Waiting to be noticed instead of showing the evidence

## Where to go next

We are building a hands-on course for exactly this path, **Linux Administration: L1 to L2**, in the Dyota course library. The first lessons are free to preview. If your team wants a custom programme, [get in touch](/contact).

*Nothing here is a guarantee of promotion. Promotions depend on your employer, your team and your results. The advice is the pattern we see work for infrastructure engineers.*
`;

export const seedPosts: SeedPost[] = [
  {
    slug: "linux-l1-to-l2-promotion-2027",
    title: "From L1 to L2: How a Linux Administrator Gets Promoted in 2027 (and Where AI Fits)",
    excerpt: "What an L2 actually does, the skills worth learning in 2027, how to use AI without breaking production, and a 90-day plan to build your promotion case.",
    cover_url: null,
    tags: ["Linux", "Career", "AI", "Infrastructure"],
    author_name: "Nitin Kumar",
    author_role: "Dyota Infotech",
    published_at: "2026-11-29T09:00:00Z",
    body_md: body.trim(),
  },
];
