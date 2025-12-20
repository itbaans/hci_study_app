# Web Application Firewall (WAF)

A specialized firewall that operates at **Layer 7 (Application Layer)** to filter HTTP/HTTPS traffic between a web application and the internet.

## Core Purpose
To protect web apps from specific vulnerabilities that standard network firewalls (Layer 3/4) miss.

## Common Threats Blocked (OWASP Top 10)
1.  **SQL Injection (SQLi)**: Attackers trying to send database commands through a login form.
2.  **Cross-Site Scripting (XSS)**: Injecting malicious scripts to steal user cookies/sessions.
3.  **Layer 7 DDoS**: Flooding the server with heavy web requests (e.g., refreshing a search page 1000 times/sec).

## Security Models
*   **Negative Model (Blacklist)**: Allow everything, but **Block** known bad patterns (Most common).
*   **Positive Model (Whitelist)**: Block everything, **Allow** only known good traffic (Stricter, harder to maintain).
