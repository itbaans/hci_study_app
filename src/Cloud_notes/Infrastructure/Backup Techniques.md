# Backup Strategies

## 1. Full Backup
A complete copy of every selected file and folder.
*   **Backup Speed**: Slowest (copies everything).
*   **Restore Speed**: Fastest (only need one file to restore).
*   **Storage Space**: High.

## 2. Incremental Backup
Backs up only the data that has changed since the **last backup of any type** (Full or Incremental).
*   **Backup Speed**: Fastest (copies very little data).
*   **Restore Speed**: Slowest (Must restore the last Full Backup + every single Incremental backup since then).
*   **Storage Space**: Lowest.

## 3. Differential Backup
Backs up only the data that has changed since the **last Full Backup**.
*   **Backup Speed**: Moderate (grows larger over time until next Full backup).
*   **Restore Speed**: Moderate (Must restore the last Full Backup + the latest Differential backup).
*   **Storage Space**: Moderate.

## Summary Table

| Type | Backs up changes since... | Backup Time | Restore Time | Storage Cost |
| :--- | :--- | :--- | :--- | :--- |
| **Full** | N/A (All Data) | High | Low | High |
| **Incremental** | Last Backup (Any) | Low | High | Low |
| **Differential** | Last Full Backup | Medium | Medium | Medium |
