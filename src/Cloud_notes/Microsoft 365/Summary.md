# Identity and Access Management

### Entra AD (formerly Azure Active Directory)

- **What it is:** Microsoft's comprehensive, cloud-based identity and access management solution that functions as a central directory for user accounts and authentication services. It is the identity backbone for Microsoft 365, Azure, and thousands of third-party applications.
    
- **How it helps:** It centralizes user identity management, enables Single Sign-On (SSO) for seamless access, and enforces security policies. It can also be synchronized with on-premises Active Directory to create a hybrid identity environment.
    
- **Use Case:** An organization uses it to give employees single sign-on access to Microsoft 365, Salesforce, etc., and to manage their access rights from one place.
    

### AAD Application Access

- **What it is:** A framework within Entra AD that controls how users authenticate to and use applications. When an application is registered, it creates an "application object" (the global template) and a "service principal" (the local instance in your tenant) that defines who can access it and what it can do.
    
- **How it helps:** Ensures only authorized users can access specific applications through assigned permissions. It also allows applications to securely access other resources on behalf of the user.
    
- **Use Case:** Granting the marketing team access to a social media management app while restricting others, and allowing that app to read user profiles without knowing their passwords.
    

### Azure Conditional Access

- **What it is:** The tool used by Entra ID to enforce organizational policies using an "if-then" logic. It brings together signals (like who the user is, where they are, what device they're on) to make a decision and enforce an action (like blocking or granting access with controls).
    
- **How it helps:** Adds a powerful layer of granular, real-time security. It moves beyond static permissions to assess risk and context for every sign-in.
    
- **Key Concepts:**
    
    - **Signals:** User, location, device, application, real-time risk.
        
    - **Decisions/Controls:** Block access, require MFA, require compliant device, limit session.
        
- **Use Case:** Requiring multi-factor authentication (MFA) for any user trying to log in from an unfamiliar country.
    

### MFA + Endpoint Security

- **What it is:** A security layer that requires users to provide two or more verification factors to gain access. This is a crucial control because passwords are often stolen. It's part of a broader endpoint security strategy that also ensures the devices themselves are secure.
    
- **How it helps:** Drastically reduces the risk of unauthorized access from compromised credentials. When combined with endpoint security (like Intune compliance), it ensures that both the user _and_ the device are trusted.
    
- **Use Case:** A user must enter their password and then approve a notification on their phone to access company email, but only if they are on a device that is marked as "compliant" by Intune.
    

# Device and Application Management (MDM/MAM)

### Azure Intune

- **What it is:** A comprehensive cloud-based endpoint management solution that provides both Mobile Device Management (MDM) and Mobile Application Management (MAM).
    
- **How it helps:**
    
    - **MDM:** Manages the entire device ("enrollment"). It's for configuring settings, enforcing policies like encryption, and wiping the device if it's lost or stolen. Best for corporate-owned devices.
        
    - **MAM:** Manages and protects only the applications and corporate data on a device, without managing the device itself. Best for personal devices (BYOD), as it allows you to wipe only company data.
        
- **Use Case:** Deploying a required work app to all company phones (MDM) and preventing users from copying/pasting data from Outlook into their personal apps on their own phones (MAM).
    

### O365/Azure MDM

- **What it is:** A lightweight, built-in mobile device management feature included with many Microsoft 365 subscriptions. It is a subset of the features available in the full Microsoft Intune service.
    
- **How it helps:** Provides essential, basic device security settings for accessing M365 data, such as enforcing PINs, preventing jailbroken devices, and performing a full device wipe. It is less granular than Intune.
    
- **Use Case:** A small business ensuring that lost personal phones can have their corporate email remotely wiped, without needing the advanced configuration options of Intune.
    

# Information Protection & Governance

### DLP (Data Loss Prevention)

- **What it is:** A service that identifies, monitors, and protects sensitive information across Microsoft 365 services (Exchange, SharePoint, OneDrive, Teams). It uses deep content analysis to find sensitive content.
    
- **How it helps:** Automatically identifies and prevents the improper sharing of sensitive data based on keywords, pattern matching (like credit card or social security numbers), and data identifiers. It can educate users with policy tips or block sharing entirely.
    
- **Use Case:** A policy blocks a Teams chat message from being sent because it contains a spreadsheet with customer Social Security numbers.
    

### Data Labels (Sensitivity Labels)

- **What it is:** A classification tool that allows you to apply persistent labels to data (documents, emails). These labels act as a stamp that applies protection settings that travel with the data.
    
- **How it helps:** Applies protection settings like encryption, watermarks, content markings, and even access restrictions for specific containers like SharePoint sites. This ensures data is protected regardless of where it's stored or who it's shared with.
    
- **Use Case:** A user labels a document as "Highly Confidential," which automatically encrypts it so only specific internal users can open it, even if the file is leaked outside the organization.
    

### Retention Policies

- **What it is:** Administrative rules that govern the lifecycle of content. These policies allow organizations to proactively decide whether to retain content for compliance, delete content to reduce risk, or both.
    
- **How it helps:** Helps organizations manage data by automatically preserving what's needed for legal or regulatory reasons and deleting what is no longer required, reducing storage footprint and legal risk.
    
- **Use Case:** Setting a policy to retain all financial documents for 7 years and then automatically delete them.
    

### Litigation Hold & In-Place Hold

- **What it is:** A feature primarily used for legal purposes to preserve all mailbox and site content in an immutable state. It preserves all original and modified versions of items, even if users delete them.
    
- **How it helps:** Ensures that all potentially relevant electronic data is preserved for eDiscovery in the event of a lawsuit, preventing intentional or accidental spoliation of evidence. Deleted items are held in a special "Recoverable Items" folder invisible to the user.
    
- **Use Case:** Placing a litigation hold on the mailboxes of key employees during a legal investigation.
    

### Content Search

- **What it is:** A core eDiscovery tool in the Microsoft 365 compliance center that allows administrators to run broad, powerful searches for content across all services, including Exchange mailboxes, SharePoint sites, OneDrive accounts, and Teams messages.
    
- **How it helps:** It is the primary tool for finding potentially relevant information for legal, regulatory, or internal investigations. Results can be previewed, analyzed, and exported for further review.
    
- **Use Case:** Searching all company mailboxes and sites for any mention of a specific project code name related to an internal audit.
    

# Security & Threat Detection

### Cloud App Security (Microsoft Defender for Cloud Apps)

- **What it is:** A comprehensive cross-SaaS solution that operates as a Cloud Access Security Broker (CASB). It provides deep visibility, strong data controls, and sophisticated threat protection for your cloud apps and services.
    
- **How it helps:** Helps discover "Shadow IT" (unapproved apps), identifies and combats cyberthreats with behavioral analytics, and controls how your data is used in real-time with session controls (e.g., block download).
    
- **Use Case:** Detecting and alerting on an impossible travel scenario, like a user logging in from the US and then from Russia 5 minutes later, and automatically forcing a password reset.
    

# Core Services & Administration

### Exchange Online

- **What it is:** The cloud-based version of the Microsoft Exchange Server. It provides hosted business-class email, calendar, contacts, and task management, fully integrated with Microsoft 365.
    
- **How it helps:** Provides secure, reliable business-class email with built-in anti-malware and anti-spam filtering, without the overhead of managing on-premises hardware.
    
- **Use Case:** The backbone of a company's internal and external communication, providing mailboxes and calendar services to all employees.
    

### User Mailbox vs Shared Mailbox

- **What it is:** A **User Mailbox** is a primary mailbox assigned to a single licensed user. A **Shared Mailbox** is a special type of mailbox that doesn't require a license (if under 50GB) and is designed for a group of people to monitor and send email from a common alias (e.g., `info@company.com`).
    
- **How it helps:** Shared mailboxes provide a centralized way for teams to handle common inquiries without using an individual's personal account. Users are granted access and can send emails "as" the shared mailbox.
    
- **Use Case:** A customer service team uses a shared mailbox for `support@company.com` to manage and respond to support tickets.
    

### Exchange Online Mail Flow

- **What it is:** The entire process and set of configurable rules (known as transport rules) that dictate how email messages are routed into, within, and out of your Exchange Online organization.
    
- **How it helps:** Allows for powerful customization of email handling. Administrators can create rules to redirect messages, add disclaimers, block attachments, or route mail through specific "connectors" for security or archiving purposes.
    
- **Use Case:** Creating a transport rule to add a legal disclaimer to the bottom of all outgoing emails and to block emails with executable attachments.
    

### SharePoint Online

- **What it is:** Microsoft's cloud-based service that helps organizations share and manage content, knowledge, and applications. It is the core content service for Microsoft 365.
    
- **How it helps:** It is used to create internal websites (intranets) for communication and collaboration. Critically, it also serves as the storage backend for files in Microsoft Teams, OneDrive for Business, and Office 365 Groups.
    
- **Use Case:** A department creates a SharePoint site to store all their project documents, news, and resources, which are then surfaced as files within their corresponding Microsoft Team.
    

### Azure PowerShell

- **What it is:** A set of modules for PowerShell that provide cmdlets (commands) for managing Azure and Microsoft 365 resources directly from the command line.
    
- **How it helps:** Enables powerful automation and scripting for tasks that are repetitive, complex, or not possible through the graphical admin centers. It is an essential tool for efficient, large-scale administration.
    
- **Use Case:** An admin writes a script to connect to Exchange Online and generate a report of all user mailbox sizes, a task that would be tedious to do manually.