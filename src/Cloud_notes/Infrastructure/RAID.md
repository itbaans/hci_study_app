# RAID (Redundant Array of Independent Disks)

A storage virtualization technology that combines multiple physical disk drive components into a single logical unit for the purposes of data redundancy, performance improvement, or both.

## Common RAID Levels

### RAID 0 (Striping)
*   **Concept**: Splits ("stripes") data evenly across two or more disks.
*   **Redundancy**: None. If one drive fails, **all data is lost**.
*   **Performance**: Excellent (Read/Write).
*   **Use Case**: Temporary data, caching, high-performance computing where data loss is acceptable.

### RAID 1 (Mirroring)
*   **Concept**: Creates an exact copy (mirror) of a set of data on two or more disks.
*   **Redundancy**: High. Can survive the failure of N-1 disks.
*   **Performance**: Good Read, Slower Write (must write to both).
*   **Use Case**: OS drives, transaction logs, critical systems requiring high availability.

### RAID 5 (Striping with Parity)
*   **Concept**: Stripes data and parity information across three or more disks.
*   **Redundancy**: Can survive the failure of **one** disk. Data is rebuilt using parity.
*   **Performance**: Good Read, Slow Write (due to parity calculation).
*   **Use Case**: General purpose file servers, balanced performance/capacity.

### RAID 10 (1+0)
*   **Concept**: A stripe of mirrors. Combines RAID 1 (mirroring) and RAID 0 (striping).
*   **Redundancy**: Can survive multiple disk failures (as long as they aren't in the same mirror pair).
*   **Performance**: Excellent Read/Write.
*   **Use Case**: Database servers, high I/O applications.

## Summary Table

| Level | Min Disks | Redundancy | Performance | Storage Efficiency |
| :--- | :--- | :--- | :--- | :--- |
| **RAID 0** | 2 | None | High | 100% |
| **RAID 1** | 2 | High | Medium | 50% |
| **RAID 5** | 3 | Medium (1 disk) | Medium | 67-94% (N-1) |
| **RAID 10** | 4 | High | High | 50% |
