# PowerBI and On-Premises Data Gateway

## Power BI
**Power BI** is a collection of software services, apps, and connectors that work together to turn unrelated sources of data into coherent, visually immersive, and interactive insights. It is a **SaaS (Software as a Service)** offering, though it connects heavily with PaaS and IaaS data sources.

### Key Components
1.  **Power BI Desktop**: A Windows application for building reports.
2.  **Power BI Service**: The online SaaS (cloud) service where reports are published and shared.
3.  **Power BI Mobile Apps**: For viewing reports on the go.

### Key Functions
-   **Data Transformation**: Cleaning and shaping data (using Power Query).
-   **Data Modeling**: Creating relationships between different data tables.
-   **Visualization**: Creating charts, graphs, and maps.

---

## On-Premises Data Gateway
The **On-Premises Data Gateway** acts as a bridge to provide quick and secure data transfer between on-premises data (data that isn't in the cloud) and several Microsoft cloud services.

### Why is it needed?
If your database (e.g., SQL Server) sits on a physical server in your office or a legacy datacenter, the cloud (Power BI Service) cannot access it directly due to firewalls. The Gateway solves this.

### How it works
1.  **Installation**: You install the Gateway software on a server within your local network.
2.  **Outbound Connection**: The Gateway creates an outbound connection to the Azure Service Bus. It does *not* require opening inbound ports in your firewall.
3.  **Query Execution**: When a cloud user interacts with a report, the query is sent to the Gateway, which executes it against the local database and returns the results to the cloud securely.

### Types of Gateways
1.  **Standard Mode**: For enterprise use; allows multiple users to connect to multiple on-prem data sources.
2.  **Personal Mode**: For individual use; runs on your laptop and is only for your own reports.
