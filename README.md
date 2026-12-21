# 🔐 Dual Layer Vault

A web application for managing personal data using a dual-layer access model,
designed to improve privacy and control in situations where access may be observed or pressured.

---

## 🌐 Live Demo

https://dual-layer-vault.vercel.app/

---

## 📦 Repository

https://github.com/lubiejewskidaniel/dual-layer-vault

---

## 📖 Overview

This project was developed as part of a final year dissertation investigating how personal data applications
can improve security in situations where access occurs under pressure or observation.

Most existing authentication systems assume that users authenticate voluntarily and under full control.
However, this assumption does not hold in real-world scenarios where users may be required to unlock their device
or application in the presence of others.
In such cases, traditional authentication mechanisms provide little protection,
as successful login typically grants full access to all stored data.

To address this limitation, the project explores a dual-layer, coercion-resistant access model implemented at the application level.
The system separates data into two categories: standard and protected.
Standard data remains accessible under normal conditions,
while protected data requires an additional PIN and remains hidden unless explicitly unlocked.

The application was designed as a functional web-based prototype,
allowing users to interact with both access levels
and experience controlled disclosure in practice.
Rather than attempting to eliminate coerced access entirely,
the system aims to reduce involuntary data exposure by giving users
more control over what is visible in different access scenarios.

The project also evaluates the trade-off between security and usability,
as introducing additional access layers may increase complexity and cognitive effort.

---

## Demonstration Access

Use the [live research prototype](https://dual-layer-vault.vercel.app/) to create an individual test account. Use synthetic data only; do not store real sensitive information in this research prototype.

---

## ✨ Features

- Dual-layer access model (standard vs protected data)
- Controlled disclosure of sensitive information
- PIN-based protection for protected entries
- Server-side enforcement of access control (Firebase Admin)
- Automatic vault lock after inactivity
- Entry management (create, view, delete)
- Basic access logging

The system is designed specifically to support scenarios where access may be observed or occur under pressure.

---

## 🛠️ Tech Stack

Next.js (App Router), Firebase Authentication, Firestore, Firebase Admin SDK, JavaScript / React

---

## 🚀 Getting Started (Local Setup)

git clone https://github.com/lubiejewskidaniel/dual-layer-vault.git  
cd dual-layer-vault

code .

npm install

Create a .env.local file and add Firebase config

npm run dev

http://localhost:3000

---

## 🔐 Security Notes

The application implements a bounded, application-level approach to coercion-resistant access.

- PINs are hashed using bcrypt
- Protected entries are enforced on the server side
- Secure cookies are used for session handling
- Automatic locking reduces exposure
- And firebase rules implemented

The system does not prevent coercion itself but reduces involuntary data disclosure.

---

## ⚠️ Limitations

This project is implemented as a prototype within a bounded threat model.

- No end-to-end encryption
- No brute-force protection for PIN attempts
- Does not address advanced threats (e.g. malware)
- Limited-scale user evaluation

---

## 🧪 Testing

Manual testing was conducted covering authentication, PIN access, protected data visibility, and auto-lock behaviour.

---

## 🎓 Project Context

This project is part of a BSc dissertation investigating whether a dual-layer,
coercion-resistant access architecture can improve protection in forced-access scenarios
without unacceptable usability trade-offs.

---

## 👤 Author

Daniel Lubiejewski
