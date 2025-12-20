# Azure Core Services (Concise)

## Compute (Running Code)
-   **Azure Virtual Machines (VMs)**: IaaS. Windows or Linux servers. You manage the OS.
-   **Azure App Service**: PaaS. Host web apps, REST APIs, and mobile back ends. Supports .NET, Java, Node.js, Python, etc. Automatic scaling and patching.
-   **Azure Functions**: Serverless. Run small snippets of code (functions) in response to events (timers, HTTP requests) without managing servers.

## Networking (Connectivity)
-   **Azure Virtual Network (VNet)**: A private network in the cloud. Isolates your resources.
-   **Load Balancer**: Distributes inbound network traffic across multiple VMs (Layer 4).
-   **Application Gateway**: A web traffic load balancer (Layer 7) that includes a **Web Application Firewall (WAF)**.
-   **ExpressRoute**: A private, dedicated physical fiber connection between your on-premises datacenter and Azure (does not go over the public internet).

## Storage (Data)
-   **Azure Blob Storage**: Object storage for massive amounts of unstructured data (images, videos, logs).
-   **Azure Files**: Fully managed file shares in the cloud accessible via standard SMB protocol (like a network drive).
-   **Azure SQL Database**: Relational database as a service (PaaS).

## Identity & Security
-   **Microsoft Entra ID** (formerly Azure Active Directory): The cloud-based identity and access management service. Handles login (authentication) and permissions (authorization).
-   **Azure Key Vault**: Safeguards cryptographic keys and secrets (passwords, certificates) used by cloud apps.
-   **Microsoft Defender for Cloud**: A unified infrastructure security management system (CSPM & CWPP).
