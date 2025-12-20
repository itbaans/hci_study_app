# Active Directory (AD)

Microsoft’s directory service used to centrally manage identities, permissions, and policies within a network.

## Core Functions

1.  **Authentication (AuthN)**: Verifying who a user is (Username/Password).
2.  **Authorization (AuthZ)**: Verifying what a user can access (Permissions).
3.  **Group Policy**: Enforcing security settings and configurations across all computers (e.g., forcing screensaver locks, disabling USB ports).
4.  **LDAP**: The protocol used to query the directory.

## Hierarchy Structure

### 1. Forest
The top-level container. A security boundary.
*   **Contains**: One or more Domains.
*   **Schema**: Defines the object classes (e.g., User, Computer) shared by all domains in the forest.

### 2. Domain
A logical group of network objects (computers, users, devices) that share the same AD database.
*   **Example**: `contoso.com`
*   **Trusts**: Domains can be configured to trust each other to share resources.

### 3. Organizational Unit (OU)
A container *within* a Domain.
*   **Purpose**: To organize objects (e.g., "HR", "Sales", "Laptops").
*   **Delegation**: You can assign a specific admin to manage just one OU.
*   **Policies**: Group Policies (GPOs) are typically applied at the OU level.

## Key Objects
*   **Domain Controller (DC)**: The physical server that runs Active Directory and responds to authentication requests.
*   **User**: Represents an individual person.
*   **Group**: A collection of users. Permissions should always be assigned to Groups, not individual Users.
