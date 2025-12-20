# RPO vs RTO

Two critical metrics for Disaster Recovery (DR) and Business Continuity Planning (BCP).

## 1. Recovery Point Objective (RPO)
*   **Definition**: The maximum acceptable amount of **data loss**, measured in time.
*   **Question**: "How much data can we afford to lose?"
*   **Example**: An RPO of 15 minutes means you must back up data at least every 15 minutes. If a crash happens, you lose only the last 15 minutes of work.
*   **Focus**: Data Backup & Replication frequency.

## 2. Recovery Time Objective (RTO)
*   **Definition**: The maximum acceptable amount of **downtime**.
*   **Question**: "How quickly must we be back online?"
*   **Example**: An RTO of 4 hours means the system must be up and running within 4 hours of the disaster.
*   **Focus**: Failover speed & System restoration.

## Comparison Table

| Metric | Focus | Cost implication |
| :--- | :--- | :--- |
| **RPO** | Data Loss Tolerance | Lower RPO = Higher Storage/Bandwidth cost (Frequent backups) |
| **RTO** | Downtime Tolerance | Lower RTO = Higher Infrastructure cost (Hot standby sites) |
