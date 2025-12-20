# SharePoint Fundamentals & Platform Architecture

SharePoint is more than just file storage; it is a **PaaS (Platform as a Service)** that allows organizations to build intranets, manage content, and automate business processes.

## 1. Core Architecture (The Hierarchy)

Understanding the hierarchy is essential for administration and architecture.

1.  **Tenant**: The top level of your organization in Microsoft 365 (e.g., `contoso.sharepoint.com`).
2.  **Hub Sites**: A logical grouping of related sites (e.g., "HR Hub" connecting Benefits, Payroll, and Recruiting sites). They share navigation, branding, and search scope.
3.  **Site Collections (Sites)**: The core unit of management.
    *   **Team Sites**: Connected to a Microsoft 365 Group. Optimized for collaboration (has a Team, Planner, OneNote).
    *   **Communication Sites**: No M365 Group. Optimized for broadcasting information to a large audience (intranet homepages, news).
4.  **Apps (Lists & Libraries)**: The containers for data.
    *   **Document Libraries**: For storing files (Word, Excel, PDF). Supports versioning, co-authoring, and metadata.
    *   **Lists**: Structured data (rows and columns) similar to Excel but with database-like features. Used for issue trackers, contact lists, inventory, etc.
5.  **Items/Files**: The actual content within lists and libraries.

## 2. Permissions & Security

SharePoint uses an **Inheritance** model for permissions.

*   **Default State**: A file inherits permissions from its folder, which inherits from the Library, which inherits from the Site.
*   **Breaking Inheritance**: You can stop inheritance at any level to assign unique permissions (e.g., locking down a specific folder in a public library).
*   **Security Groups**: Best practice is to assign permissions to Groups, not individuals.
    *   *Owners*: Full Control.
    *   *Members*: Edit access (can add/delete files).
    *   *Visitors*: Read-only access.

## 3. SharePoint as a PaaS (Platform)

SharePoint serves as a backend platform for building low-code business applications.

### Integration with Power Platform
*   **Power Apps**: Replaces the default SharePoint "New Item" forms with custom apps. You can build mobile-friendly apps that read/write data directly to SharePoint Lists.
*   **Power Automate (Flow)**: Automates workflows triggered by SharePoint events.
    *   *Example*: When a new document is uploaded to the "Contracts" library, automatically send an approval email to the Legal Team manager.

### Content Types & Metadata
Instead of using folders to organize files, SharePoint uses **Metadata** (columns).
*   **Managed Metadata**: A centralized hierarchy of tags (Taxonomy) used across the entire tenant to ensuring consistent naming (e.g., tagging documents with specific "Department" names).
*   **Content Types**: Reusable templates for content. A "Contract" content type might always require a "Vendor Name" and "Expiry Date" column, regardless of which site it is stored in.

## 4. Modern vs. Classic Experience
*   **Classic**: The older, hierarchical interface. Relies heavily on rigid master pages and server-side publishing features. Harder to make mobile-responsive.
*   **Modern**: The current standard. Built on client-side technologies (React, SPFx). It is "flat" (uses Hub sites instead of sub-sites), faster, fully mobile-responsive, and easier for non-technical users to edit.

## 5. External Sharing
SharePoint allows secure collaboration with people outside the organization (Guests).
*   **Anonymous Links**: "Anyone with the link" (least secure, usually time-limited).
*   **Authenticated External User**: Requires the guest to log in with a Microsoft account or a verification code sent to their email.
