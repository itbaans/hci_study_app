The following notes are structured to provide a foundational understanding of Microsoft 365 for an administrator, incorporating the most current terminology and organizational structure.

---

## Microsoft 365: Foundational Administrator's Guide

Microsoft 365 (M365) is a cloud-based suite of productivity, identity, collaboration, security, and compliance services. It is an evolution of Office 365, offering a much broader feature set.

### 1. The Core Components (Productivity & Identity)

|Component|Description|**Administrator Portal**|
|---|---|---|
|**Microsoft Entra ID (formerly Azure AD)**|The **core identity service** for the entire M365 platform. It manages all user accounts, groups, and access controls for cloud applications. A "tenant" is your organization's dedicated instance within Entra ID.|**Microsoft Entra Admin Center**|
|**Exchange Online**|Cloud-based email, calendaring, and contact service. Manages mailboxes, mail flow, and email-related security policies.|**Exchange Admin Center (EAC)**|
|**SharePoint Online**|The content and storage backbone. Provides storage for all files, documents, and content used by Teams and M365 Groups.|**SharePoint Admin Center**|
|**OneDrive for Business**|Personal cloud file storage for individual users, managed under the SharePoint service infrastructure.|**SharePoint Admin Center**|
|**Microsoft Teams**|The unified communication and collaboration platform: chat, meetings, video conferencing, and application integration.|**Teams Admin Center**|
|**Microsoft 365 Apps**|The suite of desktop applications (Word, Excel, PowerPoint, Outlook). Licensing allows up to five PCs/Macs, five tablets, and five phones per user.|**Microsoft 365 Apps Admin Center**|

### 2. Administrator Portals and Their Focus

M365 administration is distributed across several specialized portals, which are often linked from the main hub.

|Portal Name|Primary Function / Focus Area|
|---|---|
|**Microsoft 365 Admin Center**|**Central Hub & User/Billing Management.** Handles generic tasks: user creation/licensing, subscription/billing, service health reports, basic user roles, and support requests.|
|**Microsoft Entra Admin Center (Identity)**|**Identity and Access Management (IAM).** Manages all users, groups, conditional access policies, authentication methods, and hybrid identity synchronization.|
|**Microsoft Defender Portal (Security)**|**Security and Threat Protection.** Manages anti-malware, anti-spam, threat intelligence, endpoint security (antivirus), and automated threat investigation across the M365 ecosystem.|
|**Microsoft Purview Portal (Compliance)**|**Data Governance, Compliance, and Risk.** Manages Data Loss Prevention (DLP), information protection (sensitive data labeling), data retention/archiving policies, and eDiscovery.|
|**Microsoft Intune Admin Center (Device)**|**Endpoint Management.** Manages and secures organizational devices (Windows, Mac, iOS, Android). Used for mobile device management (MDM), app deployment, and setting device compliance policies.|

### 3. Identity and User Management

- **Users & Licensing:** Users can be created in either the M365 Admin Center or the Entra Admin Center; changes sync between them. A license (SKU) must be assigned for a user to access services (e.g., E3, Business Premium).
    
- **Hybrid Identity:** For organizations with on-premises Active Directory (AD), **Azure AD Connect** (or Cloud Sync) is used to synchronize users and passwords from on-premises AD to **Microsoft Entra ID**.
    
    - **Password Hash Sync:** A secure, one-way synchronization of a cryptographic hash of the user's password, ensuring the actual password is never stored in the cloud.
        
- **Role-Based Access Control (RBAC):** Permissions are granted by assigning **Admin Roles** to users. Best practice is to use **Principle of Least Privilege**, limiting the number of **Global Administrators** (who have full access everywhere).
    

### 4. Collaboration Structure (Groups)

All modern collaboration in M365 is built around different types of groups.

|Group Type|Primary Purpose & Features|Core Technologies|
|---|---|---|
|**Security Group**|Used **only for assigning permissions** to M365 resources (e.g., granting access to a SharePoint site).|Microsoft Entra ID|
|**Microsoft 365 Group**|**Collaboration Backbone.** A single membership list that provides a full suite of shared resources: a shared mailbox, shared calendar, dedicated SharePoint site, and a Planner board.|Microsoft Entra ID, Exchange, SharePoint|
|**Microsoft Team**|**Real-Time Collaboration.** An **extension** of an M365 Group. Adds chat, voice/video calling, channels, and third-party application integration to the group's existing resources.|Microsoft Teams (built on an M365 Group)|

### 5. Data Security and Migration

- **Data Resiliency (Microsoft's SLA):** User content (e.g., in OneDrive) is stored with high availability. Data is replicated across multiple disks, mirrored within the data center, and geographically replicated to a sister data center.
    
- **Migration:** Various methods exist to move data to M365:
    
    - **Mail Migration:** Tools are available in the Exchange Admin Center for **IMAP** (mail only) or **Cutover/Staged/Hybrid** (for on-premises Exchange).
        
    - **Content Migration:** Tools and services exist to move on-premises documents and files into SharePoint and OneDrive.