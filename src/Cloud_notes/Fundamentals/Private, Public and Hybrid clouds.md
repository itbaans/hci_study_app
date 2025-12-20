# Cloud Deployment Models

## 1. Public Cloud
Resources (hardware, storage, network) are owned and operated by a third-party provider and delivered over the internet.
*   **Access**: Public internet.
*   **Tenancy**: Multi-tenant (shared hardware).
*   **CapEx vs OpEx**: OpEx (Pay-as-you-go).
*   **Pros**: No maintenance, near-infinite scalability, high reliability.
*   **Cons**: Less control over security/compliance, potential "noisy neighbor" issues.
*   **Examples**: Azure, AWS, Google Cloud.

## 2. Private Cloud
Computing resources used exclusively by a single business or organization. Can be physically located at the company’s on-site datacenter or hosted by a third-party service provider.
*   **Access**: Private network (VPN/WAN).
*   **Tenancy**: Single-tenant (dedicated hardware).
*   **CapEx vs OpEx**: CapEx (if on-prem hardware) or high OpEx (if hosted).
*   **Pros**: Maximum control, customization, and security/compliance.
*   **Cons**: High cost, maintenance responsibility (if on-prem), limited scalability.

## 3. Hybrid Cloud
A composition of two or more distinct cloud infrastructures (private, community, or public) that remain unique entities, but are bound together by standardized technology that enables data and application portability.
*   **Key Feature**: "Bursting" (moving non-sensitive spikes in traffic to public cloud while keeping sensitive core data on private).
*   **Pros**: Best of both worlds (flexibility + control).
*   **Cons**: Complex architecture and networking management.

## 4. Community Cloud
Infrastructure shared by several organizations and supports a specific community that has shared concerns (e.g., mission, security requirements, policy, and compliance considerations).
*   **Example**: Government agencies or healthcare consortiums.
