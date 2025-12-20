# SAN vs NAS vs Flash

## 1. NAS (Network Attached Storage)
*   **Type**: File-level storage (Shared Folders).
*   **Protocol**: Ethernet (TCP/IP).
*   **Use Case**: General file sharing, home directories, simple backups.
*   **Pros**: Cheap, easy to set up.
*   **Cons**: Slower performance for databases.

## 2. SAN (Storage Area Network)
*   **Type**: Block-level storage (Raw Disk).
*   **Protocol**: Fibre Channel or iSCSI.
*   **Use Case**: Databases (SQL/Oracle), Virtualization (VMware/Hyper-V).
*   **Pros**: High speed, low latency.
*   **Cons**: Expensive, complex to manage.

## 3. All-Flash Arrays
*   **Type**: Storage built entirely with SSDs (No spinning disks).
*   **Benefit**: Extremely high IOPS (Input/Output Operations Per Second).
*   **Use Case**: High-frequency trading, real-time analytics.

## Comparison Summary

| Feature | NAS | SAN |
| :--- | :--- | :--- |
| **Data Access** | Files | Blocks |
| **Network** | Standard Ethernet | Dedicated (Fibre/iSCSI) |
| **Best For** | Humans (Docs, spreadsheets) | Computers (Databases, VMs) |