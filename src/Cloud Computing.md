# Cloud Computing

**Cloud**

* provides network, compute, and storage resources in a shared environment.  
* can be accessed from anywhere and at any time via the internet.  
* companies deliver platform, software, and infrastructure services online via cloud on-demand.

### **Why Cloud?**

* **High Availability & Reliability**  
  * Ensures systems stay up and running with minimal downtime.  
  * Provides reliable infrastructure that delivers consistent performance.  
* **Disaster Recovery & Business Continuity**  
  * Protects data from physical or technical failures.  
  * Keeps backups at geographically separate locations.  
  * Enables quick recovery and resumption of operations.  
* **Simplified Management & Scalability**  
  * Makes backups, recovery, and testing easier.  
  * Scales infrastructure automatically based on demand.

### **Cloud Characteristics**

* **Shared Infrastructure:** Virtualized environment where physical resources (servers, storage, network) are shared among multiple users.  
* **Dynamic Provisioning:** Resources are automatically allocated and scaled through software automation as demand changes. Ensures continuous availability and reliability.  
* **Network Access:** Accessible over the internet.  
* **Managed Metering:** Tracks resource usage, enabling reporting, monitoring, and pay-as-you-go billing.

### **Cloud Service Models**

* **SAAS:**  
  * All services managed by cloud.  
  * Users only have an application interface.  
  * Examples: Gmail, Google Docs,  
* **PAAS**  
  * Users get access to a development and deployment platform to build their own application.  
  * Platform managed by provider.  
  * Examples: Google App Engine, Git  
* **IAAS**  
  * Providers manage the underlying hardware and network only.   
  * Examples: AWS EC2, Microsoft Azure VMs.

![][image1]

### **Deployment Models**

* **Private Cloud:**  
  * Deployed, maintained and operated for a specific organisation.  
  * Not available publicly on the internet.  
* **Public Cloud:**  
  * Available to the public on a commercial basis.  
* **Community Cloud:**   
  * Shared among a  number of organizations with similar interests and requirements.   
* **Hybrid Cloud:**   
  * Consists of multiple clouds of different types.  
  * **Transitional Cloud:** temporary intersection between private and public cloud to migrate data or applications.	

## Backups and Disaster Recovery

**RTO \- Recovery Time Objective:** maximum acceptable time required to restore a system or service after a disaster.  
**RPO \- Recovery Point Objective:** maximum acceptable amount of data loss, between the last backup and the disaster, measured in time.

### **Types of Backup**

* **Full Backup:**  
  * Creates a complete replica of all data.  
  * Each backup is independent of previous ones.  
  * fast recovery, but slow backup and requires more storage.  
* **Incremental Backup:**  
  * Backup only the data changed since the last backup.  
  * Faster and smaller backups.  
  * Recovery must follow the sequence order.  
* **Delta Backup:**  
  * A selective or on-demand backup.  
* **Nano Backup:**  
  * near real-time backups that save data instantly or in very short intervals.  
  * Implemented through snapshot technology or incremental backups.

### **Types of DR Sites**

* **Hot Site:**  
  * Fully functional site that hosts core services.  
  * Up and operational at all times.  
* **Warm Site:**  
  * Partially ready site with pre-configured servers and infrastructure.  
  * Needs some setup before activation.  
  * Auto failover.  
* **Cold Site:**  
  * Empty or inactive site with basic facilities (power, network, space).  
  * Manual setup after disaster.

## Enterprise Network and System Management

**Active Directory:** Centralized repository that contains credentials, roles, and group policies for all employees.

**Types of Admin:**

* Global  
* Environment  
* Service  
* Backup  
* Compliance 

**DHCP:** Dynamic Host Configuration Protocol. Assigns IP, provides internet access.

**Zones in Cloud Environment:**

* **Internal:** Most secure, Stores AD, Databases and firewalls.  
* **Intermediate:** Applications.  
* **Demilitarized Zone:**   
  * Outside facing layer.   
  * Isolated network that acts as buffer between organization's internal network and internet.  
  * Users can access DMZ in the worst case.

**SAN:** Storage area network. Dedicated network that connects servers to a centralized, shared storage.

**RAID Failover:** 

* RAID uses multiple drives with redundancy for data protection.  
* If one disk fails, data is rebuilt or accessed from others (automatic failover).

**Single Sign-On (SSO):** Log in once to access multiple applications — authentication is centralized.  
**Same Sign-On:** Use the same credentials for different systems, but must log in separately to each.

### **Security Incident and Event Management (SIEM):**

* A centralized system that collects and analyzes security logs from across the network — including firewalls, servers, and devices.  
* Helps detect, track, and respond to security incidents by showing what happened before, during, and after an event.  
* Tools like Microsoft Sentinel provide real-time monitoring, correlation, and mapping of all security events in one place.

## Microsoft SAAS Topics

### 1\. Entra AD (Azure Active Directory)

* Microsoft’s **cloud-based identity and access management system**.  
* Stores **user accounts, groups, roles, and permissions** for all Microsoft 365 services.  
* Provides **Single Sign-On (SSO)** – one login for Outlook, Teams, SharePoint, etc.  
* Supports **Multi-Factor Authentication (MFA)** and **Conditional Access**.  
* Admins can create **users, groups, assign licenses, and manage roles** through entra.microsoft.com.  
* Common use: Central control over who can access what in your organization.

### 2\. Exchange Online

* Cloud-based **email, calendar, and contacts** service.  
* Part of Microsoft 365; replaces traditional on-premises Exchange servers.  
* Managed through the **Exchange Admin Center (EAC)**.  
* You can create **mailboxes, distribution groups, mail flow rules**, and **connectors**.  
* Integrates with Outlook and Teams.  
* Admins can also track emails using **Message Trace**.

### 3\. SharePoint Online

* A **collaboration and document management** platform.  
* Used to create **sites, document libraries, and lists** for teams or departments.  
* Supports **permissions**, **version history**, and **real-time co-authoring**.  
* Integrates with **OneDrive and Teams** for shared file storage.  
* Example: A company can create a SharePoint site for HR to share policies and forms.

### 4\. DLP (Data Loss Prevention)

* Prevents **sensitive or confidential data** from being shared outside the organization.  
* Uses **DLP policies** that detect data like credit card numbers, SSNs, etc.  
* Can **block**, **warn**, or **log** risky actions.  
* Works in **Exchange, SharePoint, OneDrive, and Teams**.  
* Example: A DLP policy can stop users from emailing bank details to external addresses.

### 5\. Azure PowerShell

* A **command-line interface** for managing Azure and Microsoft 365 resources.  
* Allows automation of tasks like creating users or assigning licenses.  
* Common commands:  
  * `Connect-AzureAD` → login  
  * `Get-AzureADUser` → list users  
  * `New-AzureADUser` → create user  
* Very useful for admins handling multiple users or repetitive operations.

### 6\. Content Search

* Found in **Microsoft Purview (Compliance Center)**.  
* Lets admins **search emails, Teams chats, SharePoint, and OneDrive** for specific content.  
* Used for **audits, investigations, or legal requests**.  
* You can **filter by date, keyword, or user** and export results.  
* Example: Search all employee mailboxes for the word “confidential”.

### 7\. Cloud App Security (Microsoft Defender for Cloud Apps)

* A **security tool** that monitors user activity across cloud apps (like M365, Dropbox, etc.).  
* Detects **unusual behavior**, **data leaks**, and **unauthorized access**.  
* Can block risky logins or limit session activities.  
* Helps admins enforce security rules on third-party apps connected to M365.

### 8\. Litigation Hold

* Preserves **all mailbox content**, even deleted or edited emails.  
* Once enabled, **nothing can be permanently deleted** from the mailbox.  
* Useful for **legal or compliance investigations**.  
* Applied on a per-user basis through Exchange Admin Center or PowerShell.

### 9\. In-Place Hold

* Similar to Litigation Hold, but more **selective and flexible**.  
* You can hold only specific items using **filters (date, keywords, users)**.  
* Used in **eDiscovery cases** when only certain data needs to be preserved.  
* Doesn’t freeze the entire mailbox — only the matching content.

### 10\. Azure Conditional Access

* Provides **if-this-then-that style access control**.  
* Example: Require MFA when a user logs in from another country.  
* Works based on **conditions** like user location, device type, and app.  
* Strengthens security by enforcing **context-based access policies**.  
* Configured in the **Entra Admin Center** under “Conditional Access.”

### 11\. Data Labels (Sensitivity Labels)

* Used to **classify and protect documents and emails**.  
* Labels like “Public”, “Confidential”, “Highly Confidential”.  
* Can **encrypt**, **add watermarks**, and **restrict sharing** automatically.  
* Helps organizations maintain **information protection and compliance**.  
* Managed in **Microsoft Purview → Information Protection**.

### 12\. Retention Policies

* Control how long to **keep or delete** data across M365.  
* Helps organizations **comply with data retention laws**.  
* Can apply to **emails, SharePoint files, OneDrive, and Teams messages**.  
* Example: Keep emails for 5 years, delete after that automatically.  
* Configured in **Compliance Center → Data Lifecycle Management**.

### 13\. Exchange Online Mail Flow

* Controls **how emails move within and outside the organization**.  
* Includes **connectors**, **transport rules**, and **message tracing**.  
* Can add **disclaimers**, **block words**, or **redirect emails**.  
* Example: Add a footer to all outgoing emails or block certain attachments.

### 14\. User Mailbox vs Shared Mailbox

| Feature | User Mailbox | Shared Mailbox |
| ----- | ----- | ----- |
| Login | Has login credentials | No direct login |
| License | Needs license | Free (if \<50GB) |
| Purpose | Personal use | Team or department email |
| Access | Only by owner | Multiple users with permission |

Example:

* User Mailbox → ali@college.edu  
* Shared Mailbox → support@college.edu (used by several staff)

### 15\. AAD Application Access

* When an **application connects to Entra AD** for authentication.  
* Uses **OAuth** to get permission to access Microsoft data (like mail, files).  
* Admins can grant or restrict app permissions.  
* Useful for integrating custom apps or third-party tools with Microsoft 365\.

### 16\. O365 / Azure MDM (Mobile Device Management)

* Protects and controls **phones/laptops that access M365 data**.  
* Enforces security rules: require PIN, block jailbroken devices, etc.  
* If a device is lost, data can be **wiped remotely**.  
* Managed through **Intune (Microsoft Endpoint Manager)**.

### 17\. MFA \+ Endpoint Security

* **MFA (Multi-Factor Authentication):** Adds an extra layer beyond password (e.g., OTP, phone).  
* Protects against password theft or phishing.  
* **Endpoint Security:** Ensures devices accessing data are secure and compliant.  
* Together, they provide **strong access and device protection**.

### 18\. Azure Intune / Endpoint Manager

* **Intune** is Microsoft’s **cloud-based device and application management** service.  
* Lets admins **enforce security policies** on devices (Windows, Android, iOS).  
* Example policies:  
  * Require device PIN or password  
  * Encrypt device storage  
  * Restrict access to apps or data  
* Works with **Conditional Access** to ensure only secure devices access M365.  
* Can **install apps remotely, monitor compliance, and wipe devices** if lost or stolen.  
* Managed through **Microsoft Endpoint Manager portal**.

## Questions

### **1\. Comparison / Difference Questions**

1. **In-Place Hold vs Litigation Hold**

| Feature | In-Place Hold | Litigation Hold |
| ----- | ----- | ----- |
| Scope | Can target specific emails/items | Applies to entire mailbox |
| Filters | Supports date, keyword, or user filters | No filters; everything is preserved |
| Use case | eDiscovery for specific content | Legal or compliance investigations requiring full preservation |

2. **User Mailbox vs Shared Mailbox**

| Feature | User Mailbox | Shared Mailbox |
| ----- | ----- | ----- |
| Login | Has credentials | No direct login |
| License | Required | Free if \<50GB |
| Purpose | Personal email | Team or department email |
| Access | Only owner | Multiple users via delegated access |

3. **Data Label vs Sensitivity Label**

| Feature | Data Label | Sensitivity Label |
| ----- | ----- | ----- |
| Purpose | Often used generically for classification | Microsoft term for classification \+ protection policies |
| Protection | May or may not enforce encryption | Can enforce encryption, watermark, access restrictions |
| Applied to | Documents, emails | Documents, emails, SharePoint sites |

4. **Retention Policy vs In-Place Hold**

| Feature | Retention Policy | In-Place Hold |
| ----- | ----- | ----- |
| Purpose | Defines how long to keep or delete content | Preserve content for compliance/legal needs |
| Scope | Mailboxes, SharePoint, OneDrive | Usually mailboxes (specific content or all) |
| Enforcement | Can auto-delete after period | Prevent deletion until hold removed |

5. **Conditional Access vs MFA**

| Feature | Conditional Access | MFA |
| ----- | ----- | ----- |
| Purpose | Apply access rules based on conditions | Adds additional login verification |
| Scope | Users, devices, apps, locations | Users only |
| Example | Require MFA if login from outside company | OTP required for login |

6. **DLP Policy vs Data Label**

| Feature | DLP | Data/Sensitivity Label |
| ----- | ----- | ----- |
| Purpose | Prevent sensitive data from leaving org | Classify and protect data |
| Enforcement | Block, warn, log actions | Encrypt, restrict sharing, watermark |
| Applied to | Email, SharePoint, OneDrive | Email, documents, sites |

---

### **2\. “Purpose / Why” Questions**

7. **Company Portal purpose** – Allows users to **access company apps, enroll devices, and receive corporate policies** in Intune.

8. **MFA importance** – Protects accounts from **password theft, phishing, or unauthorized access**.

9. **Cloud App Security purpose** – Monitors **cloud activity, detects risk, and controls data leaks**.

10. **SharePoint Online purpose** – Centralized **file storage, sharing, collaboration**, reduces local servers.

11. **Retention Policies importance** – Ensures **data is kept or deleted per compliance rules**.

12. **Content Search purpose** – Lets admins **find emails, files, and chats** for audits, investigations, or eDiscovery.

13. **Conditional Access purpose** – Ensures **only secure users/devices under defined conditions** can access company resources.

---

### **3\. “What / Define” Questions**

14. **Azure Intune / Endpoint Manager** – Cloud tool for **managing devices and apps, enforcing security policies, and monitoring compliance**.

15. **Entra AD** – Cloud-based identity system for **users, groups, roles, and authentication**.

16. **Shared Mailbox** – Mailbox used by **multiple users**, no direct login, free if \<50GB.

17. **Litigation Hold** – Preserves **all mailbox content** for legal/compliance reasons.

18. **In-Place Hold** – Preserves **specific mailbox content** (filtered by keyword, date, or user).

19. **DLP** – **Data Loss Prevention**; stops sensitive info from leaving organization.

20. **Sensitivity Label** – Classifies and **protects data** with encryption, watermark, or access restriction.

21. **Data Label** – Marks documents/emails for **classification and optionally protection**.

22. **Exchange Online Mail Flow** – Controls **routing, filtering, and rules for email delivery**.

---

### **4\. Scenario-Based / Practical Questions**

23. **Prevent external email of confidential data** → Use **DLP policy**.

24. **Recover deleted emails** → Enable **Litigation Hold** or check **In-Place Hold** if applied.

25. **Only secure devices access emails** → Use **Intune \+ Conditional Access policies**.

26. **Search emails containing “confidential”** → Use **Content Search** in Compliance Center.

27. **Team access to a mailbox without personal login** → Use **Shared Mailbox**.

---

### **5\. True / False / Quick Recall**

28. **False** – Shared Mailbox does **not require a license** if \<50GB.

29. **False** – In-Place Hold preserves **specific content**, not entire mailbox unless set that way.

30. **False** – Data Labels are a generic term; Sensitivity Labels are **Microsoft’s structured protection labels**.

31. **True** – Conditional Access can restrict access based on **device compliance**.

32. **False** – Company Portal is used by **end users**, not admins, to enroll devices and access apps.

  


    

    

[image1]: <data:image/png;base64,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>