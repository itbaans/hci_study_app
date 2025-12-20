A **mailbox** is a data storage container associated with a user, shared account, or resource in an email system such as Microsoft Exchange (used by Microsoft 365). It holds all email messages and related items for that identity.

### Technical definition

In **Microsoft 365**, a mailbox is an **Exchange Online object** that stores and manages a user’s communication data, structured as a database entry in Exchange’s information store.

### Components

A typical mailbox contains:

- **Inbox, Sent Items, Drafts, Deleted Items:** standard folders for mail storage.
    
- **Calendar:** meeting and scheduling data.
    
- **Contacts:** address book entries.
    
- **Tasks and Notes:** user-created reminders and records.
    
- **Recoverable Items folder:** hidden system folder that stores deleted or versioned data (important for retention and litigation hold).
    

### Types of mailboxes

1. **User mailbox:** linked to a Microsoft 365 user account; used by individuals.
    
2. **Shared mailbox:** accessible by multiple users without requiring separate licenses for each user.
    
3. **Resource mailbox:** used for scheduling meeting rooms or equipment.
    
4. **Archive mailbox:** secondary storage for older emails.
    
5. **Discovery mailbox:** used to store search results during eDiscovery investigations.
    

### Location and Access

- Hosted in **Exchange Online** (cloud) or **Exchange Server** (on-premises).
    
- Accessed through Outlook, Outlook Web App, or other mail clients via Exchange protocols (MAPI, EWS, or REST APIs).
    

### Relation to compliance

Because every email, calendar item, and related metadata resides in a mailbox, legal and compliance tools (e.g., **litigation hold**, **eDiscovery**) act primarily on mailboxes to preserve or search for information.