# Networking Fundamentals

## Core Services

### DNS (Domain Name System)
*   **Function**: Translates human-readable domain names (e.g., `www.google.com`) into IP addresses (e.g., `142.250.190.46`).
*   **Analogy**: The phonebook of the internet.

### DHCP (Dynamic Host Configuration Protocol)
*   **Function**: Automatically assigns IP addresses and network configuration (Subnet Mask, Default Gateway) to devices on a network.
*   **Benefit**: Eliminates the need to manually configure every device.

## Network Security

### DMZ (Demilitarized Zone)
*   **Definition**: A physical or logical subnetwork that contains and exposes an organization's external-facing services (web servers, mail servers) to an untrusted network (the internet).
*   **Purpose**: Adds an extra layer of security. If the web server in the DMZ is compromised, the attacker still does not have access to the internal private network (LAN) where sensitive data resides.
*   **Architecture**:
    *   **Single Firewall**: One firewall with 3 legs (Internet, DMZ, LAN).
    *   **Dual Firewall**: One firewall between Internet-DMZ, and a second firewall between DMZ-LAN (More secure).

### VPN (Virtual Private Network)
*   **Function**: Extends a private network across a public network. It enables users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network.
*   **Use Case**: Remote employees connecting to the corporate office securely.
