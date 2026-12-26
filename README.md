# Personal Health Manager

A simple personal health record app with a built-in health agent. The whole app is one file, `index.html`, with no build step.

**Demo website:** https://manjais88.github.io/PersonalHealthManager/

## Features

- **Accounts:** each customer logs in, creates a profile and keeps private records. Customers can delete their account and data.
- **Records:** enter lab reports with the range printed on each report, then compare results over time.
- **Track:** log blood pressure, weight and blood glucose, with charts.
- **Medicines:** a list of current and stopped medicines. It does not send dose reminders.
- **Goals and visits:** weekly goals, plus dates for retests and appointments.
- **Health agent:** answers from the customer's records, logs readings after confirmation, and understands small spelling mistakes.
- **Demo:** sample data for a made-up person. Nothing in the demo is saved.

## Where it runs

| Place | Demo | Login and saved records | Open questions to Claude |
| --- | --- | --- | --- |
| Published on claude.ai | Yes | Yes | Yes, with the customer's permission |
| Opened from your computer or GitHub Pages | Yes | No | No |

Login, storage and Claude answers use features that claude.ai gives to published pages (`user`, `db` and `sample`). To run them on your own website, replace them with your own sign-in service, database and AI service.

## Try it

Download `index.html`, open it in a browser, and choose **Try the demo first**.

## Safety

- The agent does not diagnose or advise on medicines.
- Emergency messages show fixed advice for India: call 112, or Tele-MANAS on 14416 for mental health support.
- A clinician has not reviewed the health text or the warning limits. This must be done before real use.
- Get a security review, and legal advice on India's data protection and medical device rules, before storing real customers' health data.

Never add real health records, passwords or keys to this repository.
