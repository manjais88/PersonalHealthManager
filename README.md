# Personal Health Manager

A simple personal health record app with a built-in health agent. The whole app is one file, `index.html`, with no build step and no server.

**Website:** https://manjais88.github.io/PersonalHealthManager/

## Features

- **Accounts:** each customer creates a username and password, fills in a profile and keeps private records. Customers can change their password or delete their account.
- **Records:** enter lab reports with the range printed on each report, then compare results over time.
- **Track:** log blood pressure, weight and blood glucose, with charts.
- **Medicines:** a list of current and stopped medicines. It does not send dose reminders.
- **Goals and visits:** weekly goals, plus dates for retests and appointments.
- **Health agent:** answers from the customer's records, logs readings after confirmation, and understands small spelling mistakes.
- **Demo:** sample data for a made-up person. Nothing in the demo is saved.

## How login works on the website

Accounts live only in the browser where they were created. Nothing is sent to a server.

- Records are encrypted with AES-GCM. The key is made from the password with PBKDF2-SHA-256 (600,000 rounds). The password itself is never stored.
- A forgotten password cannot be reset, and the records cannot be recovered without it.
- To use another device, choose **Download backup** on the profile page, then **Restore a backup** on the other device. Devices do not stay in sync.
- Clearing browser data or losing the device removes the records. Safari can also clear sites that have not been opened for a week. Keep a recent backup.
- Encryption does not protect against someone using the device while a customer is logged in, or against harmful software on it.

The copy published on claude.ai uses the customer's Claude account for login and storage instead, and can also answer open questions with Claude.

## Try it

Open the website, or download `index.html` and open it in a browser. Choose **Create account**, or **Try the demo first**.

## Safety

- The agent does not diagnose or advise on medicines.
- Emergency messages show fixed advice for India: call 112, or Tele-MANAS on 14416 for mental health support.
- A clinician has not reviewed the health text or the warning limits. This must be done before real use.
- Get a security review, and legal advice on India's data protection and medical device rules, before offering this to real customers.

Never add real health records, backup files, passwords or keys to this repository.
