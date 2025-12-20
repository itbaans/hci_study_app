# Azure SQL Services: IaaS vs. PaaS

When migrating a SQL database to Azure, there are two primary deployment models. Understanding the difference is critical for exams and architectural decisions.

## 1. SQL Server on Azure VMs (IaaS)
This is "Infrastructure as a Service." You are essentially renting a virtual machine in the cloud and installing the SQL Server software on it (or using a pre-installed image).

-   **Control**: You have **100% control** over the OS and the SQL Server instance. You can install other apps, access the file system, and patch the OS when you want.
-   **Management Overhead**: **High**. You are responsible for OS updates, SQL patches, backups, and high availability configuration.
-   **Best For**:
    -   Migrating legacy applications that require specific SQL versions or OS-level access.
    -   "Lift and shift" migrations where you want to move fast without code changes.

## 2. Azure SQL Database (PaaS)
This is "Platform as a Service." Microsoft manages the hardware, the OS, and the database software. You just use the database.

-   **Control**: Limited. You cannot access the underlying VM or operating system. You only manage the data and schemas.
-   **Management Overhead**: **Low**. Microsoft handles patching, backups, and high availability automatically.
-   **Features**: Includes built-in AI for performance tuning, automatic scaling, and serverless options.
-   **Best For**:
    -   New modern cloud applications.
    -   Teams that want to focus on development rather than database administration.

## Summary Comparison

| Feature | SQL on VM (IaaS) | Azure SQL Database (PaaS) |
| :--- | :--- | :--- |
| **OS Access** | Yes (RDP/SSH) | No |
| **Patching** | User Managed | Automatic (Microsoft) |
| **Backups** | User Configured | Automatic |
| **Version** | Any (2012, 2016, 2019...) | Always latest stable version |
| **Effort** | High (Admin required) | Low (Dev-focused) |
