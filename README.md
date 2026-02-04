# IAM-Permissions-Explorer
Product Management assignment: Designing a low-fidelity IAM Permissions Explorer for cloud security teams. Focuses on identifying, investigating, and remediating excessive or unused IAM permissions with clear user flow, prioritization logic, and audit-friendly remediation.


📌 IAM Permissions Explorer – Product Management Assignment
Overview

This repository contains my submission for the Product Management Trainee assignment at AccuKnox. The objective of this exercise is to design a simple, intuitive solution that helps cloud security engineers identify, investigate, and remediate excessive or unused IAM permissions across cloud environments.

The focus of this submission is product thinking, user experience, and security problem understanding, not implementation or coding.

Problem Statement

Cloud environments often accumulate excessive, unused, or over-privileged IAM permissions over time due to rapid scaling, role reuse, and limited visibility. This increases the attack surface and creates risks such as unauthorized access and privilege escalation.

Security engineers need a clear and efficient way to:

Identify risky IAM permissions

Understand why they are risky

Take safe and auditable remediation actions

User Persona

Primary User: Cloud Security Engineer

Manages IAM permissions across multiple cloud accounts

Responsible for enforcing least privilege access

Needs quick visibility into high-risk and unused permissions

Requires confidence and auditability before applying changes

Proposed Solution

The IAM Permissions Explorer provides a simple, end-to-end workflow to reduce IAM risk through four key stages:

Overview: High-level visibility into IAM risk across cloud accounts

Investigation: Detailed analysis of permissions for a selected identity

Remediation: Safe, controlled permission changes or review workflows

Confirmation: Clear success feedback and audit traceability

Wireframe Flow

This submission includes low-fidelity wireframes created in Figma, focusing on clarity and logical flow.

Screen 1: IAM Permissions Overview

Cloud account selector

Summary of high-risk, unused, and admin-level permissions

Filterable list of IAM identities

Goal: Help users quickly identify where risk exists.

Screen 2: IAM Permission Details

Identity metadata and attached policies

Used vs unused permissions

Risk indicators and usage context

Goal: Enable informed decision-making before remediation.

Screen 3: Remediation and Review

Selection of permissions to modify or remove

Impact warnings and review options

Audit logging support

Goal: Ensure safe and auditable remediation.

Screen 4: Remediation Success

Confirmation of action taken

Summary of changes

Audit confirmation and navigation options

Goal: Provide user confidence and completion feedback.

Feature Prioritization

P0 (Must Have)

IAM visibility across accounts

Risk classification and unused permission detection

Manual remediation with audit logging

P1 (Should Have)

Usage timelines

Approval and review workflows

P2 (Nice to Have)

Automated remediation

Policy templates and historical trends

Success Metrics

Reduction in high-risk IAM permissions

Percentage of unused permissions removed

Time to identify and remediate risky access

Adoption of remediation workflows

Bonus: Development Action Items

Fetch IAM data from cloud provider APIs

Define permission risk scoring logic

Track permission usage over time

Implement audit logging and rollback mechanisms

Assets

📐 Wireframes: (Add Figma link or PNG screenshots here)

🎥 Loom Walkthrough (3 min): (Add video link here)

Notes

This submission is intentionally low-fidelity and conceptual, focusing on product reasoning and security workflows rather than UI polish or technical implementation.

👤 Author

Dhwanil Bhavsar
Final-year B.Tech Computer Science (Information & Cyber Security)
