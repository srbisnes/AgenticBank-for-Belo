# Quantum Lab — FALCON / FN-DSA

## Status
As of 7 December 2026, FN-DSA (derived from FALCON) is still in NIST standardization under planned FIPS 206. Do not claim FIPS 206 conformance or use a competition/pre-standard implementation as a production signing dependency.

## Objective
Prepare BELO TRUSTOPS for cryptographic migration without binding the platform to an unstable algorithm or wire format.

## Workstreams
1. Inventory current cryptographic primitives, key owners, certificates, protocols and data retention.
2. Introduce algorithm identifiers and versioned signature envelopes.
3. Preserve crypto-agility: allow algorithm rotation and hybrid transition without schema redesign.
4. Benchmark only pinned, reviewed implementations using official known-answer tests once the final specification and test vectors exist.
5. Compare signature/public-key sizes, key generation, signing/verification latency, memory, RNG requirements, side-channel resistance, interoperability and key lifecycle.
6. Threat model downgrade attacks, algorithm confusion, key substitution and mixed-version verification.
7. Require independent cryptographic review before production.

## Current platform boundary
No FALCON/FN-DSA signing code is deployed. The Quantum Lab UI is a research workbench and documentation surface only. Current evidence uses SHA-256 fingerprints; this is hashing, not a post-quantum signature.

## Approved alternatives today
NIST has finalized ML-DSA (FIPS 204) and SLH-DSA (FIPS 205). Selection for a real deployment must be based on validated modules, protocol support, compliance requirements and independent review, not on this prototype.

## References
- NIST Post-Quantum Cryptography: https://csrc.nist.gov/projects/post-quantum-cryptography
- NIST FIPS 206 status update: https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y/m/a11CmUsuBQAJ
