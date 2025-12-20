### **Definition**

- **Operational Technology (OT)** refers to hardware and software systems that monitor and control physical processes, devices, and infrastructure (e.g., industrial machinery, power grids, pipelines, manufacturing systems).
    
- **OT Security** is the practice of protecting these systems from cyber threats, ensuring safety, reliability, and availability of critical operations.
    

---

### **Key Characteristics**

- OT systems prioritize **availability and safety** over confidentiality.
    
- Often run on legacy hardware/software not designed with security in mind.
    
- Typically use specialized protocols (e.g., Modbus, DNP3, OPC) rather than standard IT protocols.
    

---

### **Examples of OT Systems**

- SCADA (Supervisory Control and Data Acquisition)
    
- ICS (Industrial Control Systems)
    
- PLCs (Programmable Logic Controllers)
    
- DCS (Distributed Control Systems)
    

---

### **OT Security Risks**

1. **Legacy/Unpatched Systems** – Many run outdated OS or firmware.
    
2. **Flat Networks** – Lack segmentation, making lateral movement easy for attackers.
    
3. **Physical Consequences** – Attacks can cause real-world damage (shutdowns, explosions, safety hazards).
    
4. **Insider Threats** – Operators or contractors misusing access.
    
5. **Convergence of IT and OT** – Linking OT systems to corporate IT/cloud increases exposure.
    

---

### **Notable OT Threats**

- Stuxnet (2010): Targeted Iranian nuclear centrifuges.
    
- BlackEnergy: Used against Ukrainian power grid.
    
- Ransomware attacks (e.g., Colonial Pipeline 2021) disrupting energy supply chains.
    

---

### **Security Practices**

- **Network Segmentation** (separating IT and OT networks, enforcing [[Networking fundamentals#DMZ]]).
    
- **Access Control** (least privilege, strong authentication).
    
- **Patch and Vulnerability Management** (though difficult on legacy OT).
    
- **Monitoring & Anomaly Detection** (specialized OT intrusion detection).
    
- **Incident Response Planning** (tailored for OT, accounting for physical safety).
    
- **Vendor Risk Management** (third-party device/software suppliers).
    

---

### **Standards & Frameworks**

- **NIST Cybersecurity Framework (CSF)**
    
- **IEC 62443** (Industrial automation and control system security)
    
- **NERC CIP** (for North American energy sector)
    

---

In short: **OT security = protecting industrial and infrastructure systems from cyberattacks to ensure physical safety, reliability, and uptime.**