# SPFx (SharePoint Framework) & M365 Integration

**SPFx (SharePoint Framework)** is the standard development model for extending the modern SharePoint user experience. Unlike older models that ran C# code on the server (which could crash the server), SPFx runs **client-side** (JavaScript/TypeScript) in the user's browser.

## 1. Core Concepts
*   **Client-Side Running**: Code runs in the browser, making it faster and safer for the server.
*   **Framework Agnostic**: You can use any JavaScript framework (React, Angular, Vue), though **React** is the default and recommended by Microsoft.
*   **Mobile Ready**: Controls built with SPFx work on the SharePoint mobile app automatically.

## 2. Integration with the Wider Office 365 Context
SPFx is no longer just for SharePoint. It has evolved into a unified development model for Microsoft 365.

### A. Microsoft Teams Integration
*   **"Write Once, Run Everywhere"**: You can build an SPFx Web Part and host it directly inside **Microsoft Teams** as a Tab.
*   **Context Awareness**: The code knows if it's running in SharePoint or Teams and can adjust its look and feel (e.g., removing borders when inside Teams).

### B. Microsoft Graph (The "Brain" of M365)
SPFx has built-in clients (`MSGraphClient`) to easily connect to the **Microsoft Graph API**. This allows your SharePoint component to interact with other M365 data securely:
*   **Outlook**: Fetch the user's latest emails.
*   **Planner**: Create tasks directly from a SharePoint page.
*   **OneDrive**: List recent files.
*   **Azure AD**: Get details about user manager/department.

### C. Viva Connections
*   SPFx is the primary way to build "Cards" for the **Viva Connections Dashboard**, which is the employee experience platform integrated into Teams.

## 3. The Modern Toolchain
Developing for SPFx requires a modern web stack, distinct from traditional Microsoft development.

| Tool | Purpose |
| :--- | :--- |
| **Node.js** | The runtime environment for the build tools (not for running the actual code). |
| **Yeoman (yo)** | A scaffolding tool. You run `@microsoft/sharepoint` generator to create the project structure. |
| **Gulp** | The task runner. Handles compiling TypeScript to JavaScript, bundling files, and running the local server. |
| **TypeScript** | A superset of JavaScript that adds types (strings, numbers), making code safer and easier to maintain. |
| **Workbench** | A local or hosted testing environment (`_layouts/15/workbench.aspx`) to test web parts without deploying them. |

## 4. Security & Deployment
*   **App Catalog**: The central place where SPFx packages (`.sppkg` files) are uploaded and managed by admins.
*   **Permissions**: SPFx web parts run in the context of the **current user**. They cannot see or do anything the logged-in user cannot do.
*   **API Management**: If your code needs to access an external API (like a company SQL database), the SharePoint Admin must explicitly approve that API permission in the admin center.
