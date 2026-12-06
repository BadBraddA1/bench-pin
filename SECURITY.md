# Security policy

## Supported versions

This project is pre-1.0. **Only the `main` branch is supported.** Older commits and unreleased branches do not receive security fixes.

## Reporting a vulnerability

Please report suspected vulnerabilities to **Hello@Braddcorp.com**. Do not open a public issue for an unpatched vulnerability. Include steps to reproduce and the affected version, and never include real secrets in a report. We aim to acknowledge reports within 7 days (best effort).

## Threat model (summary)

Bench Pin is a local, offline iPad/phone app. Custom pinout jobs are stored on the device (AsyncStorage). It does not talk to a BraddCorp server.

- Anyone with the unlocked device can read and edit saved jobs.
- This is a memory aid for soldering, not a certified wiring or safety manual. Meter before you energize a cable.

## What this project does

- No account, no cloud backend, no analytics in the app itself.
- Job lists use an on-device storage key (a string name, not a credential).

## What it does NOT do

- It does not encrypt jobs at rest beyond what the OS provides for app storage.
- It does not warn you if a pinout is unsafe or illegal in your jurisdiction.

## Operator hygiene and hardening

- Do not put customer names, site addresses, or photos of credential labels into job notes if the device is shared.
- Use a device passcode and OS app backup settings you are comfortable with.
- Run a secret scanner (gitleaks or trufflehog) over your fork before publishing it.

## Known scanner noise

`lib/storage.ts` defines `JOBS_KEY`, an AsyncStorage key name such as `bench-pin:jobs`. Secret scanners may flag it as a generic API key. It is not a credential.
