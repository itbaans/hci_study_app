// src/data.js - CloudNotes Study App Data

// --- HELPER FOR FORMATTING ---
const bullets = (items) => (
  <ul style={{ paddingLeft: '15px', margin: '5px 0' }}>
    {items.map((it, i) => <li key={i} style={{ marginBottom: '4px' }}>{it}</li>)}
  </ul>
);

const table = (headers, rows) => (
  <table style={{ borderCollapse: 'collapse', width: '100%', margin: '10px 0', fontSize: '0.9em' }}>
    <thead>
      <tr style={{ background: '#f0f0f0', borderBottom: '2px solid #ddd' }}>
        {headers.map((h, i) => <th key={i} style={{ padding: '8px', textAlign: 'left', border: '1px solid #ddd' }}>{h}</th>)}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
          {row.map((cell, j) => <td key={j} style={{ padding: '8px', border: '1px solid #ddd' }}>{cell}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

/* =========================================================================
   CATEGORY 0: IMPORTANT CONCEPTS ⭐
   Quick reference with essential points and real-world examples
   ========================================================================= */
export const importantConceptsData = [
  {
    id: 'root1',
    label: 'Cloud Fundamentals',
    content: <div><strong>Essential cloud computing concepts</strong></div>,
    children: [
      {
        label: 'Deployment Models',
        content: <div>
          <strong>Public Cloud:</strong> Multi-tenant, internet-accessible, pay-as-you-go
          {bullets([
            'Examples: Azure, AWS, Google Cloud',
            'Use Case: Startups, web apps, variable workloads',
            'Real-World: Netflix uses AWS for global streaming'
          ])}
          <br />
          <strong>Private Cloud:</strong> Single-tenant, isolated, on-premises or hosted
          {bullets([
            'Examples: VMware vSphere, OpenStack',
            'Use Case: Banks, healthcare, government (high security/compliance)',
            'Real-World: JPMorgan Chase private cloud for financial data'
          ])}
          <br />
          <strong>Hybrid Cloud:</strong> Mix of public + private
          {bullets([
            'Use Case: Burst to public cloud during peak, keep sensitive data private',
            'Real-World: Retailers use private for customer data, public for seasonal traffic spikes'
          ])}
        </div>
      },
      {
        label: 'Service Models (SaaS/PaaS/IaaS)',
        content: <div>
          <strong>SaaS - Software as a Service:</strong>
          {bullets([
            'You manage: Only your data',
            'Provider manages: Everything else',
            'Examples: Microsoft 365, Gmail, Salesforce',
            'Real-World: Companies using Office 365 for email/collaboration'
          ])}
          <br />
          <strong>PaaS - Platform as a Service:</strong>
          {bullets([
            'You manage: Application code and data',
            'Provider manages: OS, runtime, infrastructure',
            'Examples: Azure App Service, Heroku',
            'Real-World: Developers deploying web apps without managing servers'
          ])}
          <br />
          <strong>IaaS - Infrastructure as a Service:</strong>
          {bullets([
            'You manage: OS, apps, data',
            'Provider manages: Virtualization, servers, storage, network',
            'Examples: Azure VMs, AWS EC2',
            'Real-World: Migrating on-prem servers to cloud VMs'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Azure Essentials',
    content: <div><strong>Must-know Azure services and concepts</strong></div>,
    children: [
      {
        label: 'Top 5 Azure Services',
        content: <div>
          {bullets([
            '1. Azure Virtual Machines (VMs): Run Windows/Linux servers in cloud',
            '2. Blob Storage: Store massive unstructured data (images, videos, backups)',
            '3. Virtual Network (VNet): Isolated private network in Azure',
            '4. Microsoft Entra ID: Cloud identity & access management (authentication)',
            '5. Azure SQL Database: Managed relational database (PaaS)'
          ])}
          <br />
          <strong>Real-World Example:</strong>
          <p><em>E-commerce site: VMs for web servers, Blob Storage for product images, SQL Database for orders, VNet for secure communication, Entra ID for employee/customer login</em></p>
        </div>
      },
      {
        label: '3 Critical Differences',
        content: <div>
          {table(
            ['Concept', 'Option A', 'Option B', 'Key Difference'],
            [
              ['IP Address', 'Static', 'Dynamic', 'Static never changes (costs extra), Dynamic may change on restart'],
              ['VM vs Storage', 'Virtual Machine', 'Virtual Disk', 'VM = computer, Disk = hard drive attached to it'],
              ['SQL in Azure', 'SQL on VM (IaaS)', 'Azure SQL DB (PaaS)', 'IaaS = you manage OS/patches, PaaS = Microsoft manages everything']
            ]
          )}
          <br />
          <strong>Real-World:</strong>
          {bullets([
            'Static IP: Production web server needs consistent DNS endpoint',
            'VM + Disk: Your VM has OS Disk (C:) + Data Disks (D:, E:) attached',
            'Azure SQL DB: Modern apps use PaaS to avoid server management'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Infrastructure Must-Know',
    content: <div><strong>Critical infrastructure concepts</strong></div>,
    children: [
      {
        label: 'RTO vs RPO',
        content: <div>
          <strong>RTO (Recovery Time Objective):</strong> Max acceptable downtime
          {bullets([
            'Example: RTO = 4 hours → System must be up within 4 hours after disaster',
            'Real-World: E-commerce site needs 1-hour RTO (each hour down = lost sales)'
          ])}
          <br />
          <strong>RPO (Recovery Point Objective):</strong> Max acceptable data loss
          {bullets([
            'Example: RPO = 15 minutes → Backup every 15 min, lose max 15 min of data',
            'Real-World: Banking app needs 5-minute RPO (can\'t lose transactions)'
          ])}
        </div>
      },
      {
        label: 'Backup Types (Quick Reference)',
        content: <div>
          {table(
            ['Type', 'What it Does', 'Speed', 'Best For'],
            [
              ['Full', 'Copy everything', 'Slow backup, Fast restore', 'Weekly baseline'],
              ['Incremental', 'Only changes since last backup', 'Fast backup, Slow restore', 'Daily backups'],
              ['Differential', 'Changes since last FULL', 'Moderate both', 'Less frequent than incremental']
            ]
          )}
          <br />
          <strong>Real-World Strategy:</strong>
          <p><em>Sunday: Full backup. Mon-Sat: Incremental backups. If disaster on Friday, restore Sunday's full + Mon-Fri incrementals.</em></p>
        </div>
      },
      {
        label: 'HA vs DR',
        content: <div>
          <strong>High Availability (HA):</strong> Protects against small failures
          {bullets([
            'Scope: Within same datacenter/region',
            'Failover: Seconds to minutes',
            'Example: Load balancer across 3 VMs',
            'Real-World: If 1 VM crashes, traffic goes to other 2 VMs automatically'
          ])}
          <br />
          <strong>Disaster Recovery (DR):</strong> Protects against catastrophic failures
          {bullets([
            'Scope: Different geographic region',
            'Failover: Minutes to hours',
            'Example: Entire datacenter backup in another country',
            'Real-World: Hurricane destroys East Coast datacenter, failover to West Coast'
          ])}
        </div>
      },
      {
        label: 'RAID (One-Liners)',
        content: <div>
          {bullets([
            'RAID 0: Speed, no redundancy. Lose 1 disk = lose all data. Use: Temp caching',
            'RAID 1: Mirror. 2+ identical copies. Lose 1 disk = data safe. Use: OS drives',
            'RAID 5: 3+ disks with parity. Lose 1 disk = rebuild from parity. Use: File servers',
            'RAID 10: Mirror + Stripe. Best performance + redundancy. Use: Databases'
          ])}
          <br />
          <strong>Real-World:</strong>
          <p><em>SQL Server uses RAID 10 (fast reads/writes + survives disk failure). File server uses RAID 5 (balance of space/redundancy/cost).</em></p>
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Microsoft 365 Core',
    content: <div><strong>Essential M365 identity, security, compliance</strong></div>,
    children: [
      {
        label: 'Identity & Access',
        content: <div>
          <strong>Entra ID (Azure AD):</strong> Cloud identity system
          {bullets([
            'Stores: Users, groups, roles, permissions',
            'Provides: Single Sign-On (SSO) across all M365 apps',
            'Real-World: Employee logs in once, gets access to Outlook, Teams, SharePoint'
          ])}
          <br />
          <strong>MFA (Multi-Factor Authentication):</strong>
          {bullets([
            'Adds: Second verification (OTP, phone app, SMS)',
            'Real-World: Even if password stolen, attacker can\'t login without your phone'
          ])}
          <br />
          <strong>Conditional Access:</strong>
          {bullets([
            'Rules: "If user from unknown country, require MFA"',
            'Real-World: Employee traveling abroad must verify identity with extra step'
          ])}
        </div>
      },
      {
        label: 'Security (4 Pillars)',
        content: <div>
          <p><strong>Modern security focuses on 4 areas (not just network firewall):</strong></p>
          {bullets([
            '1. Identity: Who is accessing? (MFA, Conditional Access)',
            '2. Devices: Is laptop/phone secure? (Intune policies)',
            '3. Apps: Are apps safe? (Cloud App Security)',
            '4. Data: Is data protected? (DLP, Encryption)'
          ])}
          <br />
          <strong>Real-World:</strong>
          <p><em>Employee on personal laptop (Device check) → logs into M365 (Identity check) → opens confidential file in SharePoint (App + Data check).</em></p>
        </div>
      },
      {
        label: 'Compliance Essentials',
        content: <div>
          <strong>DLP (Data Loss Prevention):</strong>
          {bullets([
            'Blocks: Emailing credit card numbers externally',
            'Real-World: Employee tries to email customer SSNs → DLP blocks and alerts admin'
          ])}
          <br />
          <strong>Retention Policies:</strong>
          {bullets([
            'Rule: "Keep emails for 7 years, then delete"',
            'Real-World: Legal requirement for financial firms to retain communications'
          ])}
          <br />
          <strong>Litigation Hold:</strong>
          {bullets([
            'Freezes: All mailbox content (even deleted items)',
            'Real-World: Company in lawsuit, need to preserve all employee emails as evidence'
          ])}
        </div>
      },
      {
        label: '5 Key Admin Portals',
        content: <div>
          {bullets([
            '1. M365 Admin Center: User/license management, billing',
            '2. Entra Admin Center: Identity, groups, conditional access',
            '3. Defender Portal: Security threats, alerts, antivirus',
            '4. Purview Portal: Compliance, DLP, retention, eDiscovery',
            '5. Intune Admin Center: Device management, mobile apps'
          ])}
          <br />
          <strong>Real-World Flow:</strong>
          <p><em>Create user in M365 Admin → Assign role in Entra → Set DLP policy in Purview → Enroll device in Intune → Monitor threats in Defender</em></p>
        </div>
      }
    ]
  },
  {
    id: 'root5',
    label: 'Security Principles',
    content: <div><strong>Core security concepts</strong></div>,
    children: [
      {
        label: 'Zero Trust Model',
        content: <div>
          <p><strong>Principle:</strong> "Never trust, always verify" - Don't assume anything inside network is safe</p>
          {bullets([
            'Traditional: Trust internal network, firewall blocks external',
            'Zero Trust: Verify every access attempt (internal or external)',
            'Key: Identity-based access, not network location'
          ])}
          <br />
          <strong>Real-World:</strong>
          <p><em>Employee working from coffee shop (external network) gets same security checks as employee in office (internal network). Both must verify identity + device compliance.</em></p>
        </div>
      },
      {
        label: 'SIEM vs SOAR',
        content: <div>
          {table(
            ['Tool', 'Role', 'Function', 'Action'],
            [
              ['SIEM', '👀 The Eyes', 'Collects logs, detects patterns, alerts analysts', 'Tells humans "suspicious login detected"'],
              ['SOAR', '🤖 The Hands', 'Automates response to threats', 'Automatically blocks IP, isolates infected device']
            ]
          )}
          <br />
          <strong>Real-World Example:</strong>
          <p><em>SIEM (Microsoft Sentinel) detects 100 failed login attempts from Russia → SOAR playbook automatically blocks that IP and disables compromised account → Alerts admin.</em></p>
        </div>
      },
      {
        label: 'Defense in Depth',
        content: <div>
          <p><strong>Concept:</strong> Multiple layers of security (if one fails, others protect)</p>
          {bullets([
            'Layer 1: Network (Firewall, DMZ)',
            'Layer 2: Identity (MFA, Conditional Access)',
            'Layer 3: Devices (Antivirus, Intune policies)',
            'Layer 4: Data (Encryption, DLP)'
          ])}
          <br />
          <strong>Real-World:</strong>
          <p><em>Attacker bypasses firewall → stopped by MFA → bypasses MFA → device compliance blocks access → bypasses device check → DLP prevents data exfiltration.</em></p>
        </div>
      }
    ]
  },
  {
    id: 'root6',
    label: 'Critical Comparisons',
    content: <div><strong>Side-by-side reference for key differences</strong></div>,
    children: [
      {
        label: 'Database HA: Log Shipping vs Mirroring',
        content: <div>
          {table(
            ['Feature', 'Log Shipping', 'Database Mirroring'],
            [
              ['Failover', 'Manual', 'Automatic (with witness)'],
              ['Sync', 'Asynchronous (delay)', 'Sync or Async'],
              ['Secondary Readable', 'Yes (standby mode)', 'No'],
              ['Multiple Secondaries', 'Yes', 'No (one only)'],
              ['Best For', 'DR, reporting', 'HA with auto-failover']
            ]
          )}
          <br />
          <strong>Real-World:</strong>
          {bullets([
            'Log Shipping: Main DB in New York, read-only copy in London for reports',
            'Mirroring: Critical app needs automatic failover if primary DB fails',
            'Modern: Use Always On Availability Groups (combines benefits of both)'
          ])}
        </div>
      },
      {
        label: 'Azure Networking: Static vs Dynamic IP',
        content: <div>
          {table(
            ['Aspect', 'Static IP', 'Dynamic IP'],
            [
              ['Changes on restart?', 'No', 'Yes (may change)'],
              ['Assignment', 'Manual', 'Automatic (DHCP)'],
              ['Cost', 'Extra monthly fee', 'Free'],
              ['Use Case', 'Production services', 'Dev/Test VMs']
            ]
          )}
          <br />
          <strong>Real-World:</strong>
          {bullets([
            'Static: Web server at 20.30.40.50 (DNS points to this, can\'t change)',
            'Dynamic: Dev VM gets random IP from pool, deallocate/restart → new IP',
            'Rule: Production = Static, Temporary resources = Dynamic'
          ])}
        </div>
      },
      {
        label: 'Azure Compute: VM vs Virtual Disk',
        content: <div>
          {table(
            ['Aspect', 'Virtual Machine', 'Virtual Disk'],
            [
              ['What', 'Software computer', 'Storage file/volume'],
              ['Contains', 'CPU, RAM, NICs + Disks', 'OS, apps, data files'],
              ['Function', 'Runs applications', 'Stores data'],
              ['Can exist alone?', 'No (needs storage)', 'Yes (unattached disk)']
            ]
          )}
          <br />
          <strong>Real-World Analogy:</strong>
          <p><em>VM = Your laptop. Virtual Disk = Hard drives you can plug into your laptop. You can have multiple hard drives (OS disk, data disk) attached to one laptop (VM).</em></p>
          <br />
          <strong>Azure Example:</strong>
          {bullets([
            'Create VM → Automatically gets OS Disk (C: drive with Windows)',
            'Attach Data Disk → Add 1TB disk (D: drive for SQL databases)',
            'Detach Data Disk → Move disk to different VM without losing data'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 1: FUNDAMENTALS OF CLOUD COMPUTING
   ========================================================================= */
export const fundamentalsData = [
  {
    id: 'root1',
    label: 'Cloud Deployment Models',
    content: <div><strong>Understanding different types of cloud environments</strong></div>,
    children: [
      {
        label: 'Public Cloud',
        content: <div>
          <p>Resources (hardware, storage, network) are owned and operated by a third-party provider and delivered over the internet.</p>
          {bullets([
            'Access: Public internet',
            'Tenancy: Multi-tenant (shared hardware)',
            'CapEx vs OpEx: OpEx (Pay-as-you-go)',
            'Pros: No maintenance, near-infinite scalability, high reliability',
            'Cons: Less control over security/compliance, potential "noisy neighbor" issues',
            'Examples: Azure, AWS, Google Cloud'
          ])}
        </div>
      },
      {
        label: 'Private Cloud',
        content: <div>
          <p>Computing resources used exclusively by a single business or organization. Can be physically located at the company's on-site datacenter or hosted by a third-party service provider.</p>
          {bullets([
            'Access: Private network (VPN/WAN)',
            'Tenancy: Single-tenant (dedicated hardware)',
            'CapEx vs OpEx: CapEx (if on-prem hardware) or high OpEx (if hosted)',
            'Pros: Maximum control, customization, and security/compliance',
            'Cons: High cost, maintenance responsibility (if on-prem), limited scalability'
          ])}
        </div>
      },
      {
        label: 'Hybrid Cloud',
        content: <div>
          <p>A composition of two or more distinct cloud infrastructures (private, community, or public) that remain unique entities, but are bound together by standardized technology that enables data and application portability.</p>
          {bullets([
            'Key Feature: "Bursting" (moving non-sensitive spikes in traffic to public cloud while keeping sensitive core data on private)',
            'Pros: Best of both worlds (flexibility + control)',
            'Cons: Complex architecture and networking management'
          ])}
        </div>
      },
      {
        label: 'Community Cloud',
        content: <div>
          <p>Infrastructure shared by several organizations and supports a specific community that has shared concerns (e.g., mission, security requirements, policy, and compliance considerations).</p>
          <strong>Key Characteristics:</strong>
          {bullets([
            'Shared Infrastructure among organizations of the same community',
            'Shared Concerns with similar requirements',
            'Cost-effective as infrastructure is shared',
            'Better security and compliance than public cloud'
          ])}
          <br />
          <strong>Example:</strong> Healthcare community cloud where different hospitals can share patient data securely in compliance with healthcare regulations like HIPAA.
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Modern Cloud Concepts',
    content: <div><strong>Advanced cloud technologies and approaches</strong></div>,
    children: [
      {
        label: 'Digital Twin',
        content: <div>
          <p><strong>Definition:</strong> A real-time computational model of a physical system that mirrors its state to predict behavior and optimize performance.</p>
          <strong>Core Properties:</strong>
          {bullets([
            'State Synchronization: The twin updates in real-time using sensors (IoT) from the physical object',
            'Simulation: Allows you to run "What If" scenarios without risking the actual equipment',
            'Bidirectional: Physical → Digital (sensors update model) and Digital → Physical (model sends control commands)'
          ])}
          <br />
          <strong>Use Cases:</strong>
          {bullets([
            'Predictive Maintenance: Detecting that a part will fail before it breaks based on heat/vibration patterns',
            'Remote Monitoring: Managing a wind farm in the ocean from an office in the city',
            'Training: Training new employees on a safe digital replica before letting them touch expensive machinery'
          ])}
        </div>
      },
      {
        label: 'Operational Technology (OT)',
        content: <div>
          <p><strong>Definition:</strong> Hardware and software systems that monitor and control physical processes, devices, and infrastructure (e.g., industrial machinery, power grids, pipelines, manufacturing systems).</p>
          <strong>Key Characteristics:</strong>
          {bullets([
            'Prioritize availability and safety over confidentiality',
            'Often run on legacy hardware/software not designed with security in mind',
            'Use specialized protocols (Modbus, DNP3, OPC) rather than standard IT protocols'
          ])}
          <strong>Examples of OT Systems:</strong>
          {bullets([
            'SCADA (Supervisory Control and Data Acquisition)',
            'ICS (Industrial Control Systems)',
            'PLCs (Programmable Logic Controllers)',
            'DCS (Distributed Control Systems)'
          ])}
          <br />
          <strong>Security Practices:</strong>
          {bullets([
            'Network Segmentation (separating IT and OT networks, enforcing DMZ)',
            'Access Control (least privilege, strong authentication)',
            'Patch and Vulnerability Management',
            'Monitoring & Anomaly Detection (specialized OT intrusion detection)',
            'Incident Response Planning (tailored for OT, accounting for physical safety)'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Administrative Roles',
    content: <div><strong>Types of administrators in enterprise environments</strong></div>,
    children: [
      {
        label: 'Enterprise Admins',
        content: <div>
          <p>Highest level of AD authority, typically only a few trusted individuals.</p>
          {bullets([
            'Control over the entire AD forest, including creation/deletion of domains',
            'Can manage schema changes (the underlying structure of the AD database)'
          ])}
        </div>
      },
      {
        label: 'Domain Admins',
        content: <div>
          <p>Full administrative rights within a single domain.</p>
          {bullets([
            'Can create/delete users, reset passwords, manage group policies',
            'Control all resources within that domain',
            'Often the most powerful role in day-to-day operations'
          ])}
        </div>
      },
      {
        label: 'Server/Systems Admins',
        content: <div>
          <p>Manage domain controllers, file servers, application servers, and other infrastructure.</p>
          {bullets([
            'Handle tasks like patching, backup, monitoring, and availability',
            'May also maintain DNS, DHCP, and other network services integrated with AD'
          ])}
        </div>
      },
      {
        label: 'Network Administrators',
        content: <div>
          <p>Focus on the physical and logical network (routers, switches, firewalls, VPNs).</p>
          {bullets([
            'Ensure connectivity, secure remote access',
            'Work closely with AD admins to ensure authentication and resource access flow properly'
          ])}
        </div>
      },
      {
        label: 'Helpdesk Admins',
        content: <div>
          <p>Limited rights, typically delegated through Organizational Units (OUs).</p>
          {bullets([
            'Common tasks: resetting passwords, unlocking user accounts, joining machines to domain',
            'First-line support for employees'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 2: AZURE SERVICES
   ========================================================================= */
export const azureData = [
  {
    id: 'root1',
    label: 'Azure Core Services',
    content: <div><strong>Essential Azure services across compute, networking, storage, and security</strong></div>,
    children: [
      {
        label: 'Compute Services',
        content: <div>
          <strong>Azure Virtual Machines (VMs):</strong>
          <p>IaaS. Windows or Linux servers. You manage the OS.</p>
          <br />
          <strong>Azure App Service:</strong>
          <p>PaaS. Host web apps, REST APIs, and mobile back ends. Supports .NET, Java, Node.js, Python, etc. Automatic scaling and patching.</p>
          <br />
          <strong>Azure Functions:</strong>
          <p>Serverless. Run small snippets of code (functions) in response to events (timers, HTTP requests) without managing servers.</p>
        </div>
      },
      {
        label: 'Networking',
        content: <div>
          {bullets([
            'Azure Virtual Network (VNet): A private network in the cloud. Isolates your resources',
            'Load Balancer: Distributes inbound network traffic across multiple VMs (Layer 4)',
            'Application Gateway: A web traffic load balancer (Layer 7) that includes a Web Application Firewall (WAF)',
            'ExpressRoute: A private, dedicated physical fiber connection between your on-premises datacenter and Azure (does not go over the public internet)'
          ])}
        </div>
      },
      {
        label: 'Storage',
        content: <div>
          {bullets([
            'Azure Blob Storage: Object storage for massive amounts of unstructured data (images, videos, logs)',
            'Azure Files: Fully managed file shares in the cloud accessible via standard SMB protocol (like a network drive)',
            'Azure SQL Database: Relational database as a service (PaaS)'
          ])}
        </div>
      },
      {
        label: 'Identity & Security',
        content: <div>
          {bullets([
            'Microsoft Entra ID (formerly Azure Active Directory): Cloud-based identity and access management service. Handles login (authentication) and permissions (authorization)',
            'Azure Key Vault: Safeguards cryptographic keys and secrets (passwords, certificates) used by cloud apps',
            'Microsoft Defender for Cloud: A unified infrastructure security management system (CSPM & CWPP)'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'SQL Services',
    content: <div><strong>Understanding IaaS vs PaaS database options in Azure</strong></div>,
    children: [
      {
        label: 'SQL Server on Azure VMs (IaaS)',
        content: <div>
          <p>"Infrastructure as a Service." Renting a virtual machine and installing SQL Server software on it.</p>
          {bullets([
            'Control: 100% control over OS and SQL Server instance',
            'Management Overhead: High. Responsible for OS updates, SQL patches, backups, HA configuration',
            'Best For: Migrating legacy applications that require specific SQL versions or OS-level access, "Lift and shift" migrations'
          ])}
        </div>
      },
      {
        label: 'Azure SQL Database (PaaS)',
        content: <div>
          <p>"Platform as a Service." Microsoft manages the hardware, OS, and database software. You just use the database.</p>
          {bullets([
            'Control: Limited. Cannot access underlying VM or OS. Only manage data and schemas',
            'Management Overhead: Low. Microsoft handles patching, backups, high availability automatically',
            'Features: Built-in AI for performance tuning, automatic scaling, serverless options',
            'Best For: New modern cloud applications, teams that want to focus on development'
          ])}
          <br />
          {table(
            ['Feature', 'SQL on VM (IaaS)', 'Azure SQL Database (PaaS)'],
            [
              ['OS Access', 'Yes (RDP/SSH)', 'No'],
              ['Patching', 'User Managed', 'Automatic (Microsoft)'],
              ['Backups', 'User Configured', 'Automatic'],
              ['Version', 'Any (2012, 2016, 2019...)', 'Always latest stable'],
              ['Effort', 'High (Admin required)', 'Low (Dev-focused)']
            ]
          )}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'PowerBI & Data Gateway',
    content: <div><strong>Business Intelligence and hybrid data connectivity</strong></div>,
    children: [
      {
        label: 'Power BI',
        content: <div>
          <p><strong>Definition:</strong> A collection of software services, apps, and connectors that work together to turn unrelated sources of data into coherent, visually immersive, and interactive insights. It is a SaaS offering.</p>
          <strong>Key Components:</strong>
          {bullets([
            'Power BI Desktop: A Windows application for building reports',
            'Power BI Service: The online SaaS (cloud) service where reports are published and shared',
            'Power BI Mobile Apps: For viewing reports on the go'
          ])}
          <br />
          <strong>Key Functions:</strong>
          {bullets([
            'Data Transformation: Cleaning and shaping data (using Power Query)',
            'Data Modeling: Creating relationships between different data tables',
            'Visualization: Creating charts, graphs, and maps'
          ])}
        </div>
      },
      {
        label: 'On-Premises Data Gateway',
        content: <div>
          <p><strong>Purpose:</strong> Acts as a bridge to provide quick and secure data transfer between on-premises data and Microsoft cloud services.</p>
          <strong>Why is it needed?</strong>
          <p>If your database (e.g., SQL Server) sits on a physical server in your office, the cloud (Power BI Service) cannot access it directly due to firewalls. The Gateway solves this.</p>
          <br />
          <strong>How it works:</strong>
          {bullets([
            'Installation: Install the Gateway software on a server within your local network',
            'Outbound Connection: The Gateway creates an outbound connection to Azure Service Bus. Does not require opening inbound ports in firewall',
            'Query Execution: When a cloud user interacts with a report, the query is sent to the Gateway, which executes it against the local database and returns results to cloud securely'
          ])}
          <br />
          <strong>Types of Gateways:</strong>
          {bullets([
            'Standard Mode: For enterprise use; allows multiple users to connect to multiple on-prem data sources',
            'Personal Mode: For individual use; runs on your laptop and is only for your own reports'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Azure Comparisons & Concepts',
    content: <div><strong>Key differences and comparisons in Azure infrastructure</strong></div>,
    children: [
      {
        label: 'Static vs Dynamic IP in Azure',
        content: <div>
          <strong>Static IP:</strong> Fixed IP address that never changes (even after restart). Manually assigned. Costs extra monthly fee. Best for production servers, domain controllers, DNS, VPN gateways.
          <br /><br />
          <strong>Dynamic IP:</strong> Assigned from DHCP pool, may change on VM deallocate/restart. Automatic assignment. Free (included in VM cost). Best for dev/test environments.
          <br />
          {table(
            ['', 'Static', 'Dynamic'],
            [
              ['Changes?', 'No', 'Yes'],
              ['Cost', 'Extra fee', 'Free'],
              ['Use', 'Production', 'Dev/Test']
            ]
          )}
        </div>
      },
      {
        label: 'Virtual Machine vs Virtual Disk',
        content: <div>
          <strong>Virtual Machine (VM):</strong> Software computer running complete OS and applications. Contains vCPU, RAM, NICs, and attached disks. Examples: Azure VMs, AWS EC2.
          <br /><br />
          <strong>Virtual Disk:</strong> File acting as storage drive (VHD/VHDX format). Types: OS Disk (C:), Data Disk (D:, E:), Temporary Disk (ephemeral). Performance tiers from HDD to Ultra Disk.
          <br />
          {table(
            ['', 'VM', 'Virtual Disk'],
            [
              ['What', 'Computer', 'Storage'],
              ['Contains', 'CPU, RAM, NICs', 'OS, apps, data'],
              ['Standalone', 'No', 'Yes']
            ]
          )}
          <br />
          <em>Analogy: VM = laptop, Virtual Disk = hard drives plugged into laptop.</em>
        </div>
      },
      {
        label: 'Azure Service Models',
        content: <div>
          <p><strong>Cloud Service Models in Azure:</strong></p>
          <strong>SaaS (Software as a Service):</strong>
          {bullets([
            'All services managed by cloud provider',
            'Users only have an application interface',
            'Examples: Microsoft 365, Gmail, Google Docs, Salesforce',
            'You manage: Your data and access policies',
            'Provider manages: Everything else (app, platform, infrastructure)'
          ])}
          <br />
          <strong>PaaS (Platform as a Service):</strong>
          {bullets([
            'Users get access to a development and deployment platform to build their own application',
            'Platform managed by provider',
            'Examples: Azure App Service, Google App Engine, Heroku',
            'You manage: Application code and data',
            'Provider manages: OS, runtime, middleware, infrastructure'
          ])}
          <br />
          <strong>IaaS (Infrastructure as a Service):</strong>
          {bullets([
            'Providers manage the underlying hardware and network only',
            'Examples: Azure VMs, AWS EC2, Google Compute Engine',
            'You manage: OS, middleware, runtime, applications, data',
            'Provider manages: Virtualization, servers, storage, networking'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 3: INFRASTRUCTURE
   ========================================================================= */
export const infrastructureData = [
  {
    id: 'root1',
    label: 'Backup Strategies',
    content: <div><strong>Different approaches to data backup and recovery</strong></div>,
    children: [
      {
        label: 'Full Backup',
        content: <div>
          <p>A complete copy of every selected file and folder.</p>
          {bullets([
            'Backup Speed: Slowest (copies everything)',
            'Restore Speed: Fastest (only need one file to restore)',
            'Storage Space: High'
          ])}
        </div>
      },
      {
        label: 'Incremental Backup',
        content: <div>
          <p>Backs up only the data that has changed since the last backup of any type (Full or Incremental).</p>
          {bullets([
            'Backup Speed: Fastest (copies very little data)',
            'Restore Speed: Slowest (Must restore the last Full Backup + every single Incremental backup since then)',
            'Storage Space: Lowest'
          ])}
        </div>
      },
      {
        label: 'Differential Backup',
        content: <div>
          <p>Backs up only the data that has changed since the last Full Backup.</p>
          {bullets([
            'Backup Speed: Moderate (grows larger over time until next Full backup)',
            'Restore Speed: Moderate (Must restore the last Full Backup + the latest Differential backup)',
            'Storage Space: Moderate'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Failover Techniques',
    content: <div><strong>High availability and disaster recovery strategies</strong></div>,
    children: [
      {
        label: 'High Availability vs Disaster Recovery',
        content: <div>
          <strong>High Availability (HA):</strong>
          <p>Focuses on eliminating single points of failure within a single datacenter or availability zone. Protects against local, small-scale failures like server crash, rack power outage. Failover is rapid, often taking only seconds.</p>
          <br />
          <strong>Disaster Recovery (DR):</strong>
          <p>Focuses on ensuring survival after a large-scale disaster that incapacitates an entire datacenter or geographical region (e.g., fire, flood, earthquake). Involves failing over to a secondary site in a different location.</p>
        </div>
      },
      {
        label: 'Active-Passive',
        content: <div>
          <p>Primary system handles the full workload while a secondary (passive) system stands by.</p>
          <strong>Hot Standby:</strong>
          <p>The standby server is powered on, running, and has data synchronized in near real-time. Failover is automatic and very fast. Ideal for critical applications where minimal downtime is acceptable.</p>
          <br />
          <strong>Warm Standby:</strong>
          <p>The standby server is running, but its data is not perfectly synchronized in real-time. Data might be restored from backups or replicated periodically. Suitable for less critical applications.</p>
          <br />
          <strong>Cold Standby:</strong>
          <p>The standby server is powered off or not fully configured. Must be started, configured, and have data restored manually. Best for non-critical systems where recovery is slow (hours to days).</p>
        </div>
      },
      {
        label: 'Active-Active',
        content: <div>
          <p>Two or more active systems share the workload, typically managed by a load balancer.</p>
          <strong>Benefits:</strong>
          {bullets([
            'No Idle Resources: All servers are actively used, leading to excellent resource utilization',
            'Seamless Failover: Users typically experience no disruption during a failure',
            'Improved Performance: The distributed workload improves application response times'
          ])}
          <strong>Drawbacks:</strong>
          <p>More complex and costly to implement, requires sophisticated load balancing and application design.</p>
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Storage Technologies',
    content: <div><strong>RAID, SAN, NAS, and RPO/RTO concepts</strong></div>,
    children: [
      {
        label: 'RAID Levels',
        content: <div>
          <p><strong>RAID (Redundant Array of Independent Disks):</strong> A storage virtualization technology that combines multiple physical disk drive components into a single logical unit.</p>
          <strong>RAID 0 (Striping):</strong>
          {bullets([
            'Splits data evenly across two or more disks',
            'Redundancy: None. If one drive fails, all data is lost',
            'Performance: Excellent (Read/Write)',
            'Use Case: Temporary data, caching, high-performance computing'
          ])}
          <br />
          <strong>RAID 1 (Mirroring):</strong>
          {bullets([
            'Creates an exact copy (mirror) of data on two or more disks',
            'Redundancy: High. Can survive failure of N-1 disks',
            'Performance: Good Read, Slower Write',
            'Use Case: OS drives, transaction logs, critical systems'
          ])}
          <br />
          <strong>RAID 5 (Striping with Parity):</strong>
          {bullets([
            'Stripes data and parity information across three or more disks',
            'Redundancy: Can survive one disk failure',
            'Performance: Good Read, Slow Write (due to parity calculation)',
            'Use Case: General purpose file servers, balanced performance/capacity'
          ])}
          <br />
          <strong>RAID 10 (1+0):</strong>
          {bullets([
            'A stripe of mirrors. Combines RAID 1 (mirroring) and RAID 0 (striping)',
            'Redundancy: Can survive multiple disk failures',
            'Performance: Excellent Read/Write',
            'Use Case: Database servers, high I/O applications'
          ])}
        </div>
      },
      {
        label: 'SAN vs NAS',
        content: <div>
          <strong>NAS (Network Attached Storage):</strong>
          {bullets([
            'Type: File-level storage (Shared Folders)',
            'Protocol: Ethernet (TCP/IP)',
            'Use Case: General file sharing, home directories, simple backups',
            'Pros: Cheap, easy to set up',
            'Cons: Slower performance for databases'
          ])}
          <br />
          <strong>SAN (Storage Area Network):</strong>
          {bullets([
            'Type: Block-level storage (Raw Disk)',
            'Protocol: Fibre Channel or iSCSI',
            'Use Case: Databases (SQL/Oracle), Virtualization (VMware/Hyper-V)',
            'Pros: High speed, low latency',
            'Cons: Expensive, complex to manage'
          ])}
          <br />
          <strong>All-Flash Arrays:</strong>
          {bullets([
            'Storage built entirely with SSDs (No spinning disks)',
            'Benefit: Extremely high IOPS (Input/Output Operations Per Second)',
            'Use Case: High-frequency trading, real-time analytics'
          ])}
        </div>
      },
      {
        label: 'RPO and RTO',
        content: <div>
          <p><strong>Recovery Point Objective (RPO):</strong> The maximum acceptable amount of data loss, measured in time.</p>
          {bullets([
            'Question: "How much data can we afford to lose?"',
            'Example: An RPO of 15 minutes means you must back up data at least every 15 minutes',
            'Focus: Data Backup & Replication frequency'
          ])}
          <br />
          <p><strong>Recovery Time Objective (RTO):</strong> The maximum acceptable amount of downtime.</p>
          {bullets([
            'Question: "How quickly must we be back online?"',
            'Example: An RTO of 4 hours means the system must be up and running within 4 hours of the disaster',
            'Focus: Failover speed & System restoration'
          ])}
          <br />
          {table(
            ['Metric', 'Focus', 'Cost Implication'],
            [
              ['RPO', 'Data Loss Tolerance', 'Lower RPO = Higher Storage/Bandwidth cost'],
              ['RTO', 'Downtime Tolerance', 'Lower RTO = Higher Infrastructure cost']
            ]
          )}
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Database High Availability',
    content: <div><strong>SQL Server replication and high availability techniques</strong></div>,
    children: [
      {
        label: 'Log Shipping vs Database Mirroring',
        content: <div>
          <strong>Log Shipping:</strong>
          <p>Asynchronous backup/restore of transaction logs to standby servers. Manual failover. Secondary can be read-only. Supports multiple secondaries. Best for DR and reporting with acceptable data loss window.</p>
          <br />
          <strong>Database Mirroring (Deprecated):</strong>
          <p>Real-time log record transmission to mirror. Supports automatic failover with witness. Only one mirror allowed. Mirror not readable. Replaced by Always On Availability Groups in SQL 2012+.</p>
          <br />
          {table(
            ['Aspect', 'Log Shipping', 'Mirroring'],
            [
              ['Failover', 'Manual', 'Auto/Manual'],
              ['Sync', 'Async only', 'Sync/Async'],
              ['Readable Secondary', 'Yes', 'No'],
              ['Multiple Copies', 'Yes', 'No'],
              ['Status', 'Supported', 'Deprecated']
            ]
          )}
          <br />
          <strong>Modern:</strong> <em>Use Always On Availability Groups for new deployments (combines benefits of both).</em>
        </div>
      }
    ]
  },
  {
    id: 'root5',
    label: 'Networking Fundamentals',
    content: <div><strong>Core networking services and security concepts</strong></div>,
    children: [
      {
        label: 'Core Services',
        content: <div>
          <strong>DNS (Domain Name System):</strong>
          <p>Translates human-readable domain names (e.g., www.google.com) into IP addresses (e.g., 142.250.190.46). The phonebook of the internet.</p>
          <br />
          <strong>DHCP (Dynamic Host Configuration Protocol):</strong>
          <p>Automatically assigns IP addresses and network configuration (Subnet Mask, Default Gateway) to devices on a network. Eliminates the need to manually configure every device.</p>
        </div>
      },
      {
        label: 'Network Security (DMZ & VPN)',
        content: <div>
          <strong>DMZ (Demilitarized Zone):</strong>
          <p>A physical or logical subnetwork that contains and exposes an organization's external-facing services (web servers, mail servers) to an untrusted network (the internet).</p>
          {bullets([
            'Purpose: Adds an extra layer of security. If the web server in the DMZ is compromised, the attacker still does not have access to the internal private network (LAN)',
            'Architecture: Single Firewall (3 legs: Internet, DMZ, LAN) or Dual Firewall (more secure)'
          ])}
          <br />
          <strong>VPN (Virtual Private Network):</strong>
          <p>Extends a private network across a public network. Enables users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network.</p>
          <p><strong>Use Case:</strong> Remote employees connecting to the corporate office securely.</p>
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 4: MICROSOFT 365
   ========================================================================= */
export const microsoft365Data = [
  {
    id: 'root1',
    label: 'M365 Overview',
    content: <div><strong>Microsoft 365 core components and architecture</strong></div>,
    children: [
      {
        label: 'Core Components',
        content: <div>
          <p>Microsoft 365 (M365) is a cloud-based suite of productivity, identity, collaboration, security, and compliance services.</p>
          {table(
            ['Component', 'Description', 'Admin Portal'],
            [
              ['Microsoft Entra ID', 'Core identity service for M365 platform. Manages all user accounts, groups, and access controls', 'Microsoft Entra Admin Center'],
              ['Exchange Online', 'Cloud-based email, calendaring, and contact service', 'Exchange Admin Center (EAC)'],
              ['SharePoint Online', 'Content and storage backbone. Provides storage for all files and documents', 'SharePoint Admin Center'],
              ['OneDrive for Business', 'Personal cloud file storage for individual users', 'SharePoint Admin Center'],
              ['Microsoft Teams', 'Unified communication and collaboration platform: chat, meetings, video conferencing', 'Teams Admin Center'],
              ['Microsoft 365 Apps', 'Suite of desktop applications (Word, Excel, PowerPoint, Outlook)', 'M365 Apps Admin Center']
            ]
          )}
        </div>
      },
      {
        label: 'Admin Portals',
        content: <div>
          {table(
            ['Portal Name', 'Primary Function / Focus Area'],
            [
              ['Microsoft 365 Admin Center', 'Central Hub & User/Billing Management. Handles generic tasks: user creation/licensing, subscription/billing, service health'],
              ['Microsoft Entra Admin Center', 'Identity and Access Management (IAM). Manages all users, groups, conditional access policies, authentication methods'],
              ['Microsoft Defender Portal', 'Security and Threat Protection. Manages anti-malware, anti-spam, threat intelligence, endpoint security'],
              ['Microsoft Purview Portal', 'Data Governance, Compliance, and Risk. Manages DLP, information protection, data retention/archiving, eDiscovery'],
              ['Microsoft Intune Admin Center', 'Endpoint Management. Manages and secures organizational devices (Windows, Mac, iOS, Android)']
            ]
          )}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Microsoft Defender',
    content: <div><strong>Unified security suite for enterprise defense</strong></div>,
    children: [
      {
        label: 'Security Posture Management',
        content: <div>
          <p>Proactive defense focused on strengthening defenses to prevent breaches.</p>
          {bullets([
            'Asset Visibility: Complete inventory of all devices, apps, and assets in your environment',
            'Vulnerability Assessment: Continuously scans for weaknesses like outdated software and misconfigurations',
            'Risk-Based Prioritization: Uses threat intelligence to identify which vulnerabilities pose the most significant risk',
            'Secure Score: Measures your overall security posture and provides actionable recommendations. Higher score = better protection'
          ])}
        </div>
      },
      {
        label: 'Threat Protection',
        content: <div>
          <p>Reactive defense designed to detect and respond to active attacks.</p>
          {bullets([
            'Defender for Endpoint: Protects devices like laptops and phones using next-generation antivirus and endpoint detection and response (EDR)',
            'Defender for Office 365: Safeguards email and collaboration tools like Teams from phishing, malware',
            'Defender for Identity: Monitors user behavior and on-premises Active Directory signals to detect compromised identities',
            'Defender for Cloud Apps: A CASB that gives visibility and control over cloud apps, helps find "shadow IT"'
          ])}
        </div>
      },
      {
        label: 'Microsoft Sentinel',
        content: <div>
          <p>Scalable, cloud-native solution that functions as both a SIEM and SOAR system. Acts as a central command center for organization's security.</p>
          <strong>Core Capabilities:</strong>
          <br />
          <strong>SIEM (Security Information and Event Management):</strong>
          <p>Data collection and analysis. Pulls in security data (logs, events, alerts) from all across your digital environment. Analyzes data in real-time to identify potential threats.</p>
          <br />
          <strong>SOAR (Security Orchestration, Automation, and Response):</strong>
          <p>Action-oriented. Allows automation of common tasks and orchestration of complex responses. Build automated workflows (playbooks) to handle routine incidents.</p>
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Microsoft Purview',
    content: <div><strong>Comprehensive data governance, security, and compliance</strong></div>,
    children: [
      {
        label: 'Data Governance',
        content: <div>
          <p>Focuses on understanding and managing data assets.</p>
          {bullets([
            'Data Map and Unified Catalog: Automatically scans, discovers, and maps your entire data estate',
            'Data Classification: Uses AI and built-in sensitive information types to automatically classify and tag data',
            'Data Sharing: Enables secure and compliant data sharing without creating multiple copies'
          ])}
        </div>
      },
      {
        label: 'Data Security & Protection',
        content: <div>
          {bullets([
            'Information Protection (MIP): Apply sensitivity labels that encrypt, watermark, or restrict access to data',
            'Data Loss Prevention (DLP): Policies enforced across endpoints, email, cloud apps, and Teams to prevent accidental or malicious sharing',
            'Insider Risk Management (IRM): Detects, investigates, and acts on potentially risky behavior by employees'
          ])}
        </div>
      },
      {
        label: 'Risk & Compliance',
        content: <div>
          {bullets([
            'Compliance Manager: Provides risk-based compliance score and built-in templates for regulations (GDPR, HIPAA, ISO)',
            'eDiscovery and Audit: Tools to efficiently search, preserve, collect, and manage electronic content for legal matters',
            'Data Lifecycle Management (DLM): Policies to automate retention, archiving, and deletion of data',
            'Communication Compliance: Monitors communications to identify inappropriate content, harassment, or regulatory violations'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root4',
    label: 'Data Loss Prevention (DLP)',
    content: <div><strong>Preventing sensitive data from being lost or shared improperly</strong></div>,
    children: [
      {
        label: 'Sensitive Information Types',
        content: <div>
          <p>DLP defines "Sensitive Information Types" to identify data that needs protection.</p>
          {bullets([
            'Pre-made data types (SSN, credit cards, HIPAA, GDPR)',
            'Custom Data types created for specific business needs',
            'Confidence level determines how likely the information matches what you\'re looking for'
          ])}
        </div>
      },
      {
        label: 'Classification Methods',
        content: <div>
          <strong>On-demand classification (Regex):</strong>
          <p>Targeted scan to label files at rest using current sensitive information types and classification policies.</p>
          <br />
          <strong>EDM (Exact Data Match) Classifiers:</strong>
          <p>Advanced tools that only flag content when there is an exact match to records in a predefined sensitive data table. Highly precise, avoids false positives.</p>
          <br />
          <strong>Trainable Classifiers (ML):</strong>
          <p>Powered by machine learning. You train to recognize and categorize various types of content based on examples. Used for unstructured data.</p>
        </div>
      },
      {
        label: 'DLP Policies',
        content: <div>
          <p>A set of rules that identifies, monitors, and protects sensitive information across M365 services.</p>
          <strong>Core Policy Components:</strong>
          {bullets([
            'What to Monitor: Sensitive Information Types (SITs), sensitivity labels, retention labels',
            'Where to Monitor: Exchange, SharePoint, OneDrive, Teams, Endpoints, Cloud Apps',
            'Conditions: What must be true to trigger the rule (content contains SIT, shared externally, etc.)',
            'Actions: Audit only, Block with override, or Block entirely',
            'User Notifications: Policy Tips or email notifications'
          ])}
          <br />
          <strong>Best Practice - Phased Deployment:</strong>
          {bullets([
            'Phase 1: Audit/Simulation Mode - No blocking, events recorded for review',
            'Phase 2: Audit with Policy Tips - Users see warnings but not blocked',
            'Phase 3: Enforcement - Full blocking or blocking with override'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root5',
    label: 'Mailboxes & Compliance',
    content: <div><strong>Email management and legal hold capabilities</strong></div>,
    children: [
      {
        label: 'Mailbox Types',
        content: <div>
          <p>A mailbox is an Exchange Online object that stores and manages user's communication data.</p>
          {bullets([
            'User mailbox: Linked to a M365 user account; used by individuals',
            'Shared mailbox: Accessible by multiple users without requiring separate licenses',
            'Resource mailbox: Used for scheduling meeting rooms or equipment',
            'Archive mailbox: Secondary storage for older emails',
            'Discovery mailbox: Used to store search results during eDiscovery investigations'
          ])}
        </div>
      },
      {
        label: 'Litigation Hold',
        content: <div>
          <p>A compliance feature that preserves all mailbox content to ensure data isn't deleted or altered during legal investigations.</p>
          <strong>Purpose:</strong>
          <p>Used when organization is facing or anticipating legal action. Prevents users or automated processes from permanently deleting or modifying potentially relevant data.</p>
          <br />
          <strong>Key Behavior:</strong>
          {bullets([
            'All versions of items are preserved, including edits and deletions',
            'Deleted items remain hidden from user but retained in recoverable state',
            'Hold applies to entire mailbox'
          ])}
          <br />
          <strong>Storage Mechanism:</strong>
          <p>Preserved data is stored in a hidden folder called the Recoverable Items folder with subfolders: Deletions, Versions, Purges, and DiscoveryHolds.</p>
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 5: SECURITY
   ========================================================================= */
export const securityData = [
  {
    id: 'root1',
    label: 'Active Directory (AD)',
    content: <div><strong>Microsoft's directory service for identity and access management</strong></div>,
    children: [
      {
        label: 'Core Functions',
        content: <div>
          {bullets([
            'Authentication (AuthN): Verifying who a user is (Username/Password)',
            'Authorization (AuthZ): Verifying what a user can access (Permissions)',
            'Group Policy: Enforcing security settings and configurations across all computers',
            'LDAP: The protocol used to query the directory'
          ])}
        </div>
      },
      {
        label: 'Hierarchy Structure',
        content: <div>
          <strong>Forest:</strong>
          <p>The top-level container. A security boundary. Contains one or more Domains. Schema defines the object classes shared by all domains.</p>
          <br />
          <strong>Domain:</strong>
          <p>A logical group of network objects (computers, users, devices) that share the same AD database. Example: contoso.com. Domains can be configured to trust each other.</p>
          <br />
          <strong>Organizational Unit (OU):</strong>
          <p>A container within a Domain. Used to organize objects (e.g., "HR", "Sales", "Laptops"). You can assign specific admin to manage just one OU. Group Policies (GPOs) typically applied at OU level.</p>
        </div>
      },
      {
        label: 'Key Objects',
        content: <div>
          {bullets([
            'Domain Controller (DC): The physical server that runs Active Directory and responds to authentication requests',
            'User: Represents an individual person',
            'Group: A collection of users. Permissions should always be assigned to Groups, not individual Users'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'Cloud Security',
    content: <div><strong>Modern security landscape and approaches</strong></div>,
    children: [
      {
        label: 'The 4 Pillars of Modern Security',
        content: <div>
          <p>Since the "network perimeter" (firewall) is no longer enough in the cloud, security focuses on:</p>
          {bullets([
            'Identity (Users): The new perimeter. Verifying who is logging in (MFA, SSO)',
            'Devices: Ensuring laptops/phones are healthy and compliant before granting access',
            'Apps: Protecting the software code itself (SaaS security)',
            'Data: Encryption at rest and in transit'
          ])}
        </div>
      },
      {
        label: 'Monitoring & Response Tools',
        content: <div>
          <strong>SIEM (Security Information and Event Management):</strong>
          {bullets([
            'Role: The "Eyes"',
            'Function: Collects logs from everywhere (firewalls, servers, PCs) to detect patterns',
            'Action: Alerts analysts when something looks wrong',
            'Approach: Suggestive (Tell a human)'
          ])}
          <br />
          <strong>SOAR (Security Orchestration, Automation, and Response):</strong>
          {bullets([
            'Role: The "Hands"',
            'Function: Takes alerts from SIEM and executes pre-defined workflows (Playbooks)',
            'Action: Automatically blocks an IP, isolates a virus-infected laptop, or disables a user account',
            'Approach: Proactive/Reactive (Do it automatically)'
          ])}
        </div>
      },
      {
        label: 'Top Security Challenges',
        content: <div>
          {bullets([
            'Talent Gap: Shortage of skilled security professionals',
            'Complexity: Managing security across multi-cloud and on-prem environments',
            'Shadow IT: Employees using unauthorized cloud apps'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root3',
    label: 'Web Application Firewall (WAF)',
    content: <div><strong>Layer 7 protection for web applications</strong></div>,
    children: [
      {
        label: 'Purpose & Threats',
        content: <div>
          <p>A specialized firewall that operates at Layer 7 (Application Layer) to filter HTTP/HTTPS traffic between a web application and the internet.</p>
          <p><strong>Core Purpose:</strong> Protect web apps from specific vulnerabilities that standard network firewalls (Layer 3/4) miss.</p>
          <br />
          <strong>Common Threats Blocked (OWASP Top 10):</strong>
          {bullets([
            'SQL Injection (SQLi): Attackers trying to send database commands through a login form',
            'Cross-Site Scripting (XSS): Injecting malicious scripts to steal user cookies/sessions',
            'Layer 7 DDoS: Flooding the server with heavy web requests'
          ])}
        </div>
      },
      {
        label: 'Security Models',
        content: <div>
          {bullets([
            'Negative Model (Blacklist): Allow everything, but Block known bad patterns (Most common)',
            'Positive Model (Whitelist): Block everything, Allow only known good traffic (Stricter, harder to maintain)'
          ])}
        </div>
      }
    ]
  }
];

/* =========================================================================
   CATEGORY 6: SHAREPOINT
   ========================================================================= */
export const sharepointData = [
  {
    id: 'root1',
    label: 'SharePoint Platform',
    content: <div><strong>SharePoint as a PaaS for intranets, content management, and business processes</strong></div>,
    children: [
      {
        label: 'Core Architecture',
        content: <div>
          <p>Understanding the hierarchy is essential for administration:</p>
          {bullets([
            'Tenant: Top level of your organization in M365 (e.g., contoso.sharepoint.com)',
            'Hub Sites: Logical grouping of related sites sharing navigation, branding, and search scope',
            'Site Collections (Sites): Core unit of management - Team Sites (collaboration) and Communication Sites (broadcasting)',
            'Apps (Lists & Libraries): Containers for data. Document Libraries for files, Lists for structured data',
            'Items/Files: The actual content within lists and libraries'
          ])}
        </div>
      },
      {
        label: 'Permissions & Security',
        content: <div>
          <p>SharePoint uses an Inheritance model for permissions.</p>
          {bullets([
            'Default State: A file inherits permissions from its folder, which inherits from Library, which inherits from Site',
            'Breaking Inheritance: You can stop inheritance at any level to assign unique permissions',
            'Security Groups: Best practice is to assign permissions to Groups, not individuals'
          ])}
          <strong>Permission Levels:</strong>
          {bullets([
            'Owners: Full Control',
            'Members: Edit access (can add/delete files)',
            'Visitors: Read-only access'
          ])}
        </div>
      },
      {
        label: 'SharePoint as PaaS',
        content: <div>
          <p>SharePoint serves as a backend platform for building low-code business applications.</p>
          <strong>Integration with Power Platform:</strong>
          {bullets([
            'Power Apps: Replaces default SharePoint forms with custom apps. Build mobile-friendly apps that read/write data directly to SharePoint Lists',
            'Power Automate (Flow): Automates workflows triggered by SharePoint events. Example: When new document uploaded to Contracts library, automatically send approval email'
          ])}
          <br />
          <strong>Content Types & Metadata:</strong>
          {bullets([
            'Managed Metadata: Centralized hierarchy of tags (Taxonomy) ensuring consistent naming across entire tenant',
            'Content Types: Reusable templates for content. A "Contract" content type might always require "Vendor Name" and "Expiry Date" columns'
          ])}
        </div>
      },
      {
        label: 'Modern vs Classic',
        content: <div>
          {bullets([
            'Classic: Older hierarchical interface. Relies on rigid master pages and server-side publishing. Harder to make mobile-responsive',
            'Modern: Current standard. Built on client-side technologies (React, SPFx). Uses Hub sites, faster, fully mobile-responsive, easier for non-technical users to edit'
          ])}
        </div>
      }
    ]
  },
  {
    id: 'root2',
    label: 'SPFx & M365 Integration',
    content: <div><strong>SharePoint Framework for extending modern SharePoint</strong></div>,
    children: [
      {
        label: 'Core Concepts',
        content: <div>
          <p>SPFx (SharePoint Framework) is the standard development model for extending the modern SharePoint user experience.</p>
          {bullets([
            'Client-Side Running: Code runs in browser, making it faster and safer for server',
            'Framework Agnostic: Can use any JavaScript framework (React, Angular, Vue), though React is recommended',
            'Mobile Ready: Controls built with SPFx work on SharePoint mobile app automatically'
          ])}
        </div>
      },
      {
        label: 'M365 Integration',
        content: <div>
          <strong>Microsoft Teams Integration:</strong>
          <p>"Write Once, Run Everywhere" - Build an SPFx Web Part and host it directly inside Microsoft Teams as a Tab. Code knows if it's running in SharePoint or Teams and can adjust its look and feel.</p>
          <br />
          <strong>Microsoft Graph:</strong>
          <p>SPFx has built-in clients (MSGraphClient) to easily connect to Microsoft Graph API. This allows SharePoint component to interact with other M365 data:</p>
          {bullets([
            'Outlook: Fetch user\'s latest emails',
            'Planner: Create tasks directly from SharePoint page',
            'OneDrive: List recent files',
            'Azure AD: Get details about user manager/department'
          ])}
          <br />
          <strong>Viva Connections:</strong>
          <p>SPFx is the primary way to build "Cards" for the Viva Connections Dashboard, which is the employee experience platform integrated into Teams.</p>
        </div>
      },
      {
        label: 'Development Toolchain',
        content: <div>
          {table(
            ['Tool', 'Purpose'],
            [
              ['Node.js', 'Runtime environment for build tools (not for running actual code)'],
              ['Yeoman (yo)', 'Scaffolding tool. Run @microsoft/sharepoint generator to create project structure'],
              ['Gulp', 'Task runner. Handles compiling TypeScript to JavaScript, bundling files, running local server'],
              ['TypeScript', 'Superset of JavaScript that adds types, making code safer and easier to maintain'],
              ['Workbench', 'Local or hosted testing environment to test web parts without deploying']
            ]
          )}
        </div>
      },
      {
        label: 'Security & Deployment',
        content: <div>
          {bullets([
            'App Catalog: Central place where SPFx packages (.sppkg files) are uploaded and managed by admins',
            'Permissions: SPFx web parts run in context of current user. Cannot see or do anything the logged-in user cannot do',
            'API Management: If code needs to access external API, SharePoint Admin must explicitly approve that API permission in admin center'
          ])}
        </div>
      }
    ]
  }
];