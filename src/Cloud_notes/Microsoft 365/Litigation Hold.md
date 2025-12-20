A **litigation hold** in Microsoft 365 is a compliance feature that preserves all mailbox content—emails, calendar items, contacts, tasks, etc.—to ensure data isn’t deleted or altered during legal investigations or regulatory reviews.

**Purpose:**  
It’s used when an organization is facing, or anticipating, legal action. The goal is to prevent users (or automated processes like retention policies) from permanently deleting or modifying potentially relevant data.

**Key Behavior:**

- When a mailbox is placed on litigation hold:
    
    - All versions of items are preserved, including edits and deletions.
        
    - Deleted items remain hidden from the user but are retained in a secure, recoverable state.
        
    - The hold applies to the entire mailbox, not specific folders or messages (unless an eDiscovery case is used).
        

**Storage Mechanism:**  
Preserved data is stored in a hidden folder called the **Recoverable Items** folder. This folder has subfolders like _Deletions_, _Versions_, _Purges_, and _DiscoveryHolds_ used to track item states and versions.

**Configuration:**

- Applied through **Exchange Admin Center** or **PowerShell** (`Set-Mailbox -LitigationHoldEnabled $true`).
    
- Can include optional parameters like:
    
    - `-LitigationHoldDuration` (number of days to retain items)
        
    - `-LitigationHoldDate` and `-LitigationHoldOwner` (metadata tracking)
        

**Difference from eDiscovery Hold (or Compliance Hold):**

- **Litigation Hold:** applies to entire mailboxes.
    
- **eDiscovery/Compliance Hold:** more flexible; can target specific users, groups, or content matching a query.
    

**Use Case Example:**  
If a company anticipates a lawsuit regarding financial records, they can place key employees’ mailboxes on litigation hold to ensure that no email evidence is lost—even if users delete or edit messages.

**Scope:**  
Covers **Exchange Online** mailboxes. SharePoint and OneDrive content use **retention holds** or **preservation locks** instead.