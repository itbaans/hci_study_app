# Cloud Security Landscape

## 1. The 4 Pillars of Modern Security
Since the "network perimeter" (firewall) is no longer enough in the cloud, security focuses on:
1.  **Identity (Users)**: The new perimeter. Verifying who is logging in (MFA, SSO).
2.  **Devices**: Ensuring laptops/phones are healthy and compliant before granting access.
3.  **Apps**: Protecting the software code itself (SaaS security).
4.  **Data**: Encryption at rest and in transit.

## 2. Monitoring & Response Tools

### SIEM (Security Information and Event Management)
*   **Role**: The "Eyes".
*   **Function**: Collects logs from everywhere (firewalls, servers, PCs) to detect patterns.
*   **Action**: Alerts analysts when something looks wrong.
*   **Approach**: Suggestive (Tell a human).

### SOAR (Security Orchestration, Automation, and Response)
*   **Role**: The "Hands".
*   **Function**: Takes the alerts from SIEM and executes pre-defined workflows (Playbooks).
*   **Action**: Automatically blocks an IP, isolates a virus-infected laptop, or disables a user account.
*   **Approach**: Proactive/Reactive (Do it automatically).

## 3. Top Security Challenges
1.  **Talent Gap**: Shortage of skilled security professionals.
2.  **Complexity**: Managing security across multi-cloud and on-prem environments.
3.  **Shadow IT**: Employees using unauthorized cloud apps.