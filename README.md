<p align="center"><img src="vault-banner.png" alt="Dual-Layer Vault — Controlled disclosure and user-centred security" width="100%"></p>

<h1 align="center">Dual-Layer Vault</h1>
<p align="center"><strong>Security Engineering · Human-Centred Design · Applied Research</strong></p>
<p align="center">A research-driven web application exploring how users can control the disclosure of personal data when access takes place under observation or pressure.</p>
<p align="center"><a href="https://dual-layer-vault.vercel.app/"><strong>Live Research Prototype</strong></a> &nbsp;·&nbsp; <a href="#access-architecture">Architecture</a> &nbsp;·&nbsp; <a href="#research-and-evaluation">Research</a> &nbsp;·&nbsp; <a href="TESTING.md">Test Documentation</a></p>

| Research context | Evaluation | Validation | Implementation |
| :--- | :--- | :--- | :--- |
| BSc Computing dissertation, 2026 | 22 pre-study responses · 33 post-study responses | 8 documented manual test cases | Next.js · Firebase · Vercel |

## The engineering problem

Conventional authentication typically assumes that the person signing in is acting freely. In an observed or coerced access scenario, successful authentication may instead expose information that the user did not intend to disclose.

Dual-Layer Vault investigates a different approach: **authentication establishes identity, while a separate access layer governs what is disclosed.** The objective is to reduce involuntary exposure without introducing an unacceptable usability burden.

The system is a functional research prototype, not a production password manager or a guarantee of protection against coercion.

## Access architecture

The application distinguishes two PIN-controlled access modes. Both operate within a user's own authenticated account, but the server enforces different visibility rules.

| | Standard mode | Protected mode |
| :--- | :--- | :--- |
| Access | Standard PIN | Protected PIN |
| Standard entries | Visible | Visible |
| Protected entries | Not returned | Visible |
| Access history | Not accessible | Accessible |
| Vault session | Time-limited | Time-limited |

```mermaid
flowchart TD
    U[User] --> A[Firebase Authentication]
    A --> V[Server verifies identity and PIN]
    V --> S[Standard access session]
    V --> P[Protected access session]
    S --> R[Server-side entry filtering]
    P --> R
    R --> F[(Firestore: user-owned entries)]
    R --> N[Standard: standard entries only]
    R --> B[Protected: standard and protected entries]
    P --> L[Protected access history]
```

*Conceptual access flow: access scope is enforced on the server rather than by hiding protected records in the user interface alone.*

## Security implementation

| Concern | Implementation |
| :--- | :--- |
| Identity verification | Firebase Authentication with server-side ID token verification |
| PIN verification | bcrypt-hashed PINs with cost factor 12 |
| Access scope | Server-validated, user-bound vault sessions carrying the selected access mode |
| Session integrity | HMAC-SHA256 signed session cookies; HttpOnly, SameSite=Strict and Secure in production |
| Exposure reduction | Three-minute vault session expiry and a separate inactivity lock with a warning |
| Data isolation | Server-side user ownership and access-mode checks; Firestore access rules |
| Audit visibility | Basic access logging, viewable only in protected mode |

The architectural distinction is intentional: the Firebase identity and vault session serve different purposes, and protected visibility requires a valid protected-mode session.

## Application experience

<table>
  <tr>
    <td width="50%"><img src="vault-landing.png" width="100%" alt="Actual public landing screen of Dual-Layer Vault"></td>
    <td width="50%"><img src="vault-login.png" width="100%" alt="Actual login screen with empty email and password fields"></td>
  </tr>
  <tr>
    <td><strong>Research prototype entry point</strong></td>
    <td><strong>Identity authentication</strong></td>
  </tr>
</table>

The live prototype supports account registration, authentication, PIN-based vault access, entry creation and deletion, mode-specific visibility, automatic locking and access history.

[Explore the live prototype](https://dual-layer-vault.vercel.app/) — create an individual test account and use synthetic data only. Do not store real confidential information.

## Research and evaluation

Developed as part of the BSc (Hons) Computing dissertation at Solent University (2026), using a Design Science Research approach: identify the problem, design and implement an artefact, evaluate it, and reflect on the resulting trade-offs.

**Dissertation:** *Design and Development of a Secure and User-Centric Web Application for the Management of Sensitive Personal Data with a Dual-Layer Coercion-Resistant Access Architecture.*

| Evaluation activity | Evidence |
| :--- | :--- |
| Pre-study questionnaire | 22 responses exploring perceptions and requirements |
| Post-study evaluation | 33 participants evaluating the functional prototype |
| Findings | Participants reported improved perceived protection and generally accepted the additional access complexity; clearer onboarding was identified as an opportunity for improvement. |

These findings reflect reported user perceptions within the study; they do not establish real-world resistance to coercion or independently verified security effectiveness.

### Research dissemination

*Controlled Disclosure in Coercion-Prone Personal Data Management Systems: Design and Evaluation of a Dual-Layer Access Architecture* was accepted with minor revisions for presentation at IEEE IGNITE 2.0 (2026), then withdrawn before publication. It is not a published IEEE paper.

## Technology stack

| Layer | Technology |
| :--- | :--- |
| Application | Next.js 16 (App Router), React 19, JavaScript |
| Interface | CSS Modules |
| Authentication | Firebase Authentication |
| Data storage | Cloud Firestore |
| Server operations | Firebase Admin SDK, Next.js route handlers |
| PIN hashing | bcryptjs |
| Deployment | Vercel |

## Testing and validation

[TESTING.md](TESTING.md) records eight manual test cases marked PASS, covering:

- Valid and invalid user authentication
- Protected-data access with and without the correct PIN
- Automatic vault locking
- Entry creation and deletion
- Rejection of unauthenticated API requests

The documented results represent the original functional validation; they are not a new test run, comprehensive automated coverage or an independent security audit.

## Local development

```bash
git clone https://github.com/lubiejewskidaniel/dual-layer-vault.git
cd dual-layer-vault
npm ci
```

Configure a separate Firebase project with Authentication and Firestore, then provide the application's Firebase configuration and server-side credentials via a local `.env.local` file. Keep all service-account credentials and session-signing secrets outside version control.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Available quality and production-build commands are `npm run lint` and `npm run build`.

## Boundaries and future work

This prototype explores controlled disclosure at the application layer under a bounded threat model. It cannot prevent coercion itself, and does not claim plausible deniability, security certification or protection against advanced compromise.

Current limitations include the absence of end-to-end encryption and PIN-attempt throttling, a limited-scale evaluation, and the absence of penetration testing and automated security regression tests.

Further work could investigate rate limiting, independent threat modelling and security testing, encryption design, accessible onboarding, and a larger comparative user study.

---

<p align="center"><strong>Daniel Lubiejewski</strong><br>Software Engineer · First-Class BSc (Hons) Computing · MSc Software Engineering Student</p>
<p align="center"><a href="https://github.com/lubiejewskidaniel">GitHub</a> &nbsp;·&nbsp; <a href="https://www.daniellubiejewski.com">Portfolio</a> &nbsp;·&nbsp; <a href="https://www.linkedin.com/in/daniel-lubiejewski">LinkedIn</a></p>
