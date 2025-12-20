Application for unified data control and protection. 
1. Browser based protection
2. System based protection
3. Local file staring protection

Data Classification Services
Policy Management Services
DSPM - Data Security Posture Management
- 360 degree view of data protection issues and policies

DLP is used for preventing data to be lost.
There are alot of places where you can lose data in your company.
- Online applications
- AI agents
- File storage/sharing
- Emails
- Malicious activities

## Sensitive Information Types
DLP helps to prevent SENSITIVE data loss.
- Not all business data is created equaly improtantly.

DLP defines "Sensitive Information Types"
- Pre-made data types
- Custom Data types

If my company held sensitive social security numbers, and lets say they were stored in share point, this is very personal information that you dont want getting out into the public. 
In order to stop this, we would want to make a **Data loss prevention policy**.

Lets say I didnt want some to write "Deebaj is cool" anywhere in my company, in fact deebaj is not cool. So I would add a new custom sensitive info type
and set the appropraite information.
- The confidence level will determine how likely is the information that has these attributes in it, is the data im looking for.
- We can define the data we're looking for in either key words lists, regrex or (i forgor)
- We can also define what supporting text we want to look for that would give us context to our data and help us really know if this piece of data is exactly the thing we're looking for.


## On-demand classification - Regex
On-demand classification in Microsoft Purview offers a targeted way to scan and label files at rest, using your current sensitive information types and classification policies. This gives admins more control to protect inactive content that might otherwise be missed by real-time systems.

On-demand classification taken with [Information Protection’s continuous classification](https://learn.microsoft.com/en-us/purview/information-protection) brings a two-pronged approach to keeping sensitive items aligned with your organizations latest security policies.

With on-demand classification, organizations can:

- Extend protection to previously unclassified or inactive files, increasing overall coverage
- Strengthen data protection across your environment without relying on end-user actions
- Reduce the risk of AI tools surfacing unlabeled or unprotected information and do it all natively, without exporting your data or relying on fragmented tools

## EDM (Exact Data Match) Classifiers - Exact words
DLP's **Exact Data Match (EDM) classifiers**, particularly in a platform like **Microsoft Purview**, are advanced tools used in Data Loss Prevention (DLP) to identify and protect sensitive information by matching **exact values** from a structured data source.
Unlike traditional Sensitive Information Types (SITs) that rely on pattern matching (like regular expressions or keywords) and can result in **false positives**, EDM classifiers are highly precise because they only flag content when there is an exact match to the records in a predefined sensitive data table

## Trainable Classifiers - ML
Trainable classifiers are a tool, typically powered by machine learning (ML), that you can train to recognize and categorize various types of content based on examples. They are a powerful classification method, particularly for unstructured data that can't be easily identified using keyword lists or simple pattern matching.

In the context of Microsoft Purview (formerly Microsoft 365 compliance center), a trainable classifier is used to identify items—such as documents, emails, or communication messages—for the application of compliance policies, like:

    Sensitivity labels (for auto-labeling files).

Retention labels (for automatically applying retention or deletion policies).
Communications compliance policies (for detecting violations like abusive language).
Data Loss Prevention (DLP) policies.

## Difference between On-demand classification and Trainable classifiers
The difference between a Trainable Classifier and On-demand Classification is in their function and purpose within a data classification strategy:

    Trainable Classifier: This is the tool (the model) used to identify a specific type of content.

On-demand Classification: This is the process (the action) used to trigger a scan of historical, inactive, or unclassified data using all your existing classification tools, including trainable classifiers.

Here's a breakdown of the distinction in the context of Microsoft Purview:
Feature	Trainable Classifiers	On-demand Classification
What it is	An AI model (tool) that learns to recognize a concept (e.g., "M&A documents," "HR complaint").	An admin-initiated scan (action) of historical content.
Purpose	To define a new, complex type of sensitive content based on context.	To find and update the classification of "cold" or old files that haven't been touched since your last policy updates.
Classification Type	Used for unstructured data that is hard to define with patterns.	Uses all your active classifiers (SITs, EDM, and Trainable Classifiers).
Scope	Defines what the content is.	Defines where and when the scanning should happen (e.g., all SharePoint sites last modified before 2024).
Trigger	It's a component used in auto-labeling or DLP policies.	It's a manual request to rescan data at rest (inactive files) on a schedule or as a one-time event.

Analogy

Think of it this way:

    A Trainable Classifier is like a new, specialized bloodhound you've trained to find a specific scent (e.g., "Legal Pleading").

    On-demand Classification is like taking all your bloodhounds (the new one and the old ones) and telling them to go search the entire warehouse (your inactive data) right now to see what they missed.

You would use your Trainable Classifier within the On-demand Classification process to ensure that old, untouched files are correctly classified according to your latest definitions.

## Policies

Microsoft Purview Data Loss Prevention (DLP) policies are a key tool to help prevent the accidental or unauthorized sharing of sensitive information both inside and outside your organization.

Here is a quick rundown on what they are and how they work:

1. What a DLP Policy Does

A DLP policy is essentially a set of rules that:

    Identifies sensitive information (like credit card numbers, health records, or proprietary data).

    Monitors activities users take on that sensitive data.

    Protects the data by taking actions when a policy condition is met.

2. Core Policy Components

Every DLP policy is built on these foundational choices:
Component	Description
What to Monitor	Sensitive Information Types (SITs): Pre-defined templates (like HIPAA, GDPR) or custom definitions that use SITs, sensitivity labels, or retention labels to find specific sensitive content.
Where to Monitor	Locations: The services and applications where you want to enforce the policy. This includes: Exchange Online (email), SharePoint sites, OneDrive accounts, Teams chat and channel messages, Windows/macOS devices (Endpoint DLP), Microsoft Defender for Cloud Apps, and more.
Conditions	What must be true to trigger the rule? Examples include: content contains a specific SIT, the content is shared with people outside the organization, or the item has a specific sensitivity label.
Actions	What happens when the conditions are met? Actions can range from: Audit only (no user impact), Block with override (user can bypass by providing a justification), or Block (prevents the action entirely).
User Notifications	How is the user informed? This can include a Policy Tip (a warning in the app like Outlook or OneDrive) and/or an email notification.

3. Policy Deployment Best Practice (The Phased Approach)

It is highly recommended to roll out policies in phases to avoid disrupting user workflows and to tune out "false positives" (when the policy incorrectly identifies non-sensitive data).

    Start with Planning: Clearly define your sensitive data, stakeholders, and the high-risk use cases you are trying to prevent.

    Phase 1: Audit/Simulation Mode

        Create the policy and set it to Run the policy in simulation mode.

        No blocking actions are enforced, but events are recorded in the DLP Activity Explorer for you to review the policy's impact.

    Phase 2: Audit with Policy Tips

        Change the state to Run the policy in simulation mode and show policy tips.

        Users see warnings (policy tips) but are not blocked. This educates them and allows you to gather feedback and tune the policy.

    Phase 3: Enforcement

        Once you are confident the policy is not causing major workflow issues, change the state to Turn it on right away for full enforcement (blocking or blocking with override).

        Monitor DLP alerts closely for any issues.

In short, a DLP policy is a strategically designed, multi-component control that uses rules and actions to automatically protect your organization's sensitive data wherever it resides or moves across Microsoft 365 services.

## Alerts

The Alerts tab in Microsoft Purview Data Loss Prevention (DLP) is a central dashboard for monitoring, triaging, and investigating violations of your DLP policies. Its primary purpose is to notify administrators when an action is taken on sensitive data that matches the conditions defined in a DLP policy, allowing them to quickly assess and respond to potential data leakage risks.

Key Functions and Locations

The DLP alert management dashboard aggregates alerts generated across various Microsoft 365 services, including:

    Exchange email

    SharePoint sites

OneDrive accounts

Teams chat and channel messages

Endpoint devices

On-premises repositories

Access and Management

DLP alerts are primarily managed in two locations:

    Microsoft Purview portal: This is the dedicated DLP alert management dashboard (found under Data Loss Prevention > Alerts), which is recommended for creating and editing DLP policies.

Microsoft Defender XDR portal (Recommended): This portal is the recommended location for investigating and managing DLP alerts because it groups related DLP events into incidents and provides a unified platform for security and compliance investigation.

## DLP scenario
We are a social media management firm, Data Loss Prevention (DLP) is crucial for protecting highly sensitive client data and competitive intellectual property (IP) from both accidental and malicious leaks. The core DLP use cases revolve around protecting proprietary campaign strategies, client Personally Identifiable Information (PII), and internal creative assets.
### Important Data that we want to protect
Your firm handles several categories of high-value data that must be protected:

|Data Category|Examples|Risk from Leakage|
|---|---|---|
|**Client Confidential Data**|**Upcoming campaign strategies** or launch dates, competitor analysis, proprietary marketing research, budget information.|Loss of competitive advantage, breach of client contracts, significant financial and reputational harm.|
|**Personally Identifiable Information (PII)**|Client-side customer lists, prospect contact details, performance data that includes demographics, or social security/credit card numbers if handled.|Regulatory fines (e.g., **GDPR, CCPA**), lawsuits, and loss of client trust.|
|**Intellectual Property (IP)**|**Unpublished video content**, proprietary blog drafts, creative designs, ad copy, internal tools, and software code.|IP theft, pre-release content leaks, and loss of future revenue.|
|**Firm's Financial/HR Data**|Employee records, internal financial reports, trade secrets.|Insider threat/fraud, compliance violations.|
