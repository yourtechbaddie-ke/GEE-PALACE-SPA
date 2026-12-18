# GEE PALACE SPA — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Schema Enforcement**: Every document in `/reviews/{reviewId}` must contain strictly and only the 5 keys `['clientName', 'serviceVisited', 'rating', 'quote', 'createdAt']`. No shadow or PII keys (`email`, `phone`, `isAdmin`, `isVerified`, etc.) may be stored.
2. **Path Variable Hardening**: Every `reviewId` must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
3. **Bounded Field Sizes & Types**:
   - `clientName`: string, length `2..80`
   - `serviceVisited`: string, length `2..160`
   - `rating`: integer, `1..5`
   - `quote`: string, length `2..800`
   - `createdAt`: server timestamp (`request.time`)
4. **Temporal Integrity**: On `create`, `incoming().createdAt == request.time` is strictly enforced; clients cannot backdate or forge timestamps. On `update`, `createdAt` is immutable (`incoming().createdAt == existing().createdAt`).
5. **Write Immutability & Admin Moderation**: Public guests may submit new reviews (`create`), while editing or deleting existing reviews (`update`, `delete`) is restricted strictly to the verified business admin (`request.auth.token.email_verified == true && request.auth.token.email == 'muhatiaregina68@gmail.com'`).
6. **Public Read Scope (Zero PII)**: Reviews contain zero PII (`email`, `phone`, `address`), so published reviews can be read (`get`, `list`) by website visitors.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Shadow Field Injection (`create`)**: Valid review payload + extra `"isVerified": true` field -> rejected by `hasOnly(...)`.
2. **PII Leak Field (`create`)**: Valid review payload + `"email": "guest@example.com"` -> rejected by `hasOnly(...)`.
3. **Spoofed Past Timestamp (`create`)**: `createdAt` set to a client timestamp instead of `request.time` -> rejected by `incoming().createdAt == request.time`.
4. **Oversized Quote / Resource Poisoning (`create`)**: `quote` length 801+ characters -> rejected by `size() <= 800`.
5. **Empty / Single-Char Name (`create`)**: `clientName` `"A"` -> rejected by `size() >= 2`.
6. **Out-of-Range Rating (`create`)**: `rating: 6` or `rating: 0` or `rating: 4.5` -> rejected by `is int && >= 1 && <= 5`.
7. **Invalid Path ID (`create`)**: `reviewId` containing `$` or exceeding 128 chars -> rejected by `isValidId(reviewId)`.
8. **Missing Required Field (`create`)**: Payload missing `serviceVisited` -> rejected by `hasAll(...)`.
9. **Unauthorized Update (`update`)**: Unauthenticated or non-admin user trying to edit another guest's review -> rejected by `isAdmin()`.
10. **Unauthorized Delete (`delete`)**: Unauthenticated or non-admin user trying to delete a review -> rejected by `isAdmin()`.
11. **Unverified Admin Email Spoof (`update`/`delete`)**: Auth token with `email == 'muhatiaregina68@gmail.com'` and `email_verified == false` -> rejected by `email_verified == true`.
12. **Arbitrary Collection Write (`create`)**: Attempting to write to `/users/123` or `/admins/attacker` -> rejected by global default-deny rule.
