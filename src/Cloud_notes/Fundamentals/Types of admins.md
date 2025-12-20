In organizations that use Active Directory and enterprise networks, administrative roles are usually structured into levels of authority and specialization. Common types of administrators include:

---

### 1. **Enterprise Admins**

- Highest level of AD authority, typically only a few trusted individuals.
    
- Control over the entire AD forest, including creation/deletion of domains.
    
- Can manage schema changes (the underlying structure of the AD database).
    

---

### 2. **Domain Admins**

- Full administrative rights within a single domain.
    
- Can create/delete users, reset passwords, manage group policies, and control all resources within that domain.
    
- Often the most powerful role in day-to-day operations.
    

---

### 3. **Schema Admins**

- Specialized role with permission to modify the AD schema (the definitions of object types and attributes).
    
- Rarely used due to the high risk of system-wide impact.
    

---

### 4. **Server/Systems Administrators**

- Manage domain controllers, file servers, application servers, and other infrastructure.
    
- Handle tasks like patching, backup, monitoring, and availability.
    
- May also maintain DNS, DHCP, and other network services integrated with AD.
    

---

### 5. **Network Administrators**

- Focus on the physical and logical network (routers, switches, firewalls, VPNs).
    
- Ensure connectivity, secure remote access, and integration between sites.
    
- Work closely with AD admins to ensure authentication and resource access flow properly.
    

---

### 6. **Helpdesk / Service Desk Admins**

- Limited rights, typically delegated through Organizational Units (OUs).
    
- Common tasks: resetting passwords, unlocking user accounts, joining machines to the domain.
    
- First-line support for employees.
    

---

### 7. **Application/Service Administrators**

- Manage integration of enterprise applications with AD (e.g., Exchange Server, SharePoint, Office 365, ERP systems).
    
- Control access to specific apps, mailing lists, and service accounts.
    

---

### 8. **Security Administrators**

- Monitor and enforce security policies in AD and across the network.
    
- Configure auditing, manage privileged accounts, oversee patch compliance.
    
- Often responsible for incident response and identity protection (e.g., detecting compromised accounts).
    

---

### 9. **Delegated/O.U. Admins**

- Rights restricted to specific Organizational Units in AD.
    
- Example: a department’s IT staff might manage only their team’s users and computers.
    
- Provides granular delegation of control without compromising the entire domain.
    

---

In practice, companies layer these roles with **role-based access control (RBAC)** to minimize risk. Enterprise/Domain Admins are tightly restricted, while most daily tasks are handled by delegated admins and helpdesk staff.