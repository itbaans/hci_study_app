# Failover Techniques for High Availability and Disaster Recovery

Failover is a critical process for maintaining **business continuity** by automatically switching to a standby system or network when a primary one fails. The primary goal is to minimize downtime and data loss.

Failover strategies are typically designed for two distinct scenarios: **High Availability (HA)** and **Disaster Recovery (DR)**.

### 1. High Availability (HA) vs. Disaster Recovery (DR)

- **High Availability (HA):** Focuses on eliminating single points of failure within a *single datacenter or availability zone*. It protects against local, small-scale failures like a server crash, rack power outage, or network switch failure. The failover is rapid, often taking only seconds.

- **Disaster Recovery (DR):** Focuses on ensuring survival after a *large-scale disaster* that incapacitates an entire datacenter or geographical region (e.g., fire, flood, earthquake). This involves failing over to a secondary site in a different location, which is often hundreds or thousands of miles away.

---

### 2. Failover Architectural Patterns

The following architectural patterns can be used to implement both HA and DR.

#### Active-Passive

In this model, a primary system handles the full workload while a secondary (passive) system stands by, ready to take over in case of a failure.

- **Hot Standby:** The most common Active-Passive setup. The standby server is powered on, running, and has data synchronized in near real-time with the primary. Failover is automatic and very fast.
  - **Use Case:** Ideal for critical applications where minimal downtime is acceptable.

- **Warm Standby:** The standby server is running, but its data is not perfectly synchronized in real-time. Data might be restored from backups or replicated periodically.
  - **Use Case:** Suitable for less critical applications where a small amount of data loss and a few minutes of downtime are tolerable.

- **Cold Standby:** The standby server is powered off or not fully configured. In case of a failure, it must be started, configured, and have data restored manually.
  - **Use Case:** Best for non-critical systems, archival, or when cost is the primary concern. Recovery is slow (hours to days).

#### Active-Active

In this configuration, two or more active systems share the workload, typically managed by a **load balancer**.

- **How it works:** The load balancer distributes traffic across all active servers. If one server fails, the load balancer detects the failure and automatically reroutes traffic to the remaining healthy servers.
- **Benefits:**
  - **No Idle Resources:** All servers are actively used, leading to excellent resource utilization.
  - **Seamless Failover:** Users typically experience no disruption during a failure.
  - **Improved Performance:** The distributed workload improves application response times.
- **Drawbacks:** This model is more complex and costly to implement, as it requires sophisticated load balancing and application design that supports simultaneous operation across multiple nodes.