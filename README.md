
  # IAM Permissions Explorer

  This is a code bundle for IAM Permissions Explorer. The original project is available at https://www.figma.com/design/vBbAponZl1oCG1nvzNBk2A/IAM-Permissions-Explorer.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
  # IAM Permissions Explorer – Product Management Assignment

## Overview
This repository contains my submission for the Product Management Trainee assignment at AccuKnox. The goal of this exercise is to design a simple and intuitive solution that helps cloud security engineers identify, investigate, and remediate excessive or unused IAM permissions across cloud environments.

This submission focuses on product thinking, security workflows, and user experience rather than technical implementation.

---

## Problem Statement
Cloud environments often accumulate excessive or unused IAM permissions due to rapid scaling, role reuse, and limited visibility. These permissions increase the attack surface and introduce risks such as unauthorized access and privilege escalation.

Security engineers need a clear and efficient way to detect risky permissions, understand their impact, and take safe, auditable remediation actions.

---

## User Persona
**Cloud Security Engineer**

- Manages IAM permissions across multiple cloud accounts  
- Responsible for enforcing least privilege access  
- Needs quick visibility into high-risk and unused permissions  
- Requires confidence and auditability before applying changes  

---

## Proposed Solution
The IAM Permissions Explorer provides a simple end-to-end workflow:

1. **Overview:** High-level visibility into IAM risk across cloud accounts  
2. **Investigation:** Detailed analysis of permissions for a selected identity  
3. **Remediation:** Safe, controlled remediation with review options  
4. **Confirmation:** Clear success feedback and audit traceability  

---

## Wireframe Flow

### Screen 1: IAM Permissions Overview
Provides a dashboard view with summary metrics, filters, and a list of IAM identities to help users quickly identify where risk exists.

---

### Screen 2: IAM Permission Details
Displays detailed permission usage, risk indicators, and context for a selected identity to support informed decision-making.

---

### Screen 3: Remediation and Review
Allows users to select remediation actions with impact warnings, approval workflows, and audit logging support.

---

### Screen 4: Remediation Success
Confirms successful remediation or ticket creation and provides traceability through audit logs and navigation back to the overview.

---

## Feature Prioritization
**P0 (Must Have)**
- IAM visibility across accounts  
- Risk classification and unused permission detection  
- Manual remediation with audit logging  

**P1 (Should Have)**
- Usage timelines  
- Review and approval workflows  

**P2 (Nice to Have)**
- Automated remediation  
- Policy templates and historical trends  

---

## Success Metrics
- Reduction in high-risk IAM permissions  
- Percentage of unused permissions removed  
- Time taken to identify and remediate risky access  
- Adoption of remediation workflows  

---

## Bonus: Development Action Items
- Integrate IAM data from cloud provider APIs  
- Define permission risk scoring logic  
- Track permission usage over time  
- Implement audit logging and rollback support  

---

## Assets
- Loom Walkthrough Video: https://drive.google.com/drive/folders/1hXUQYVlk96ONRZke_31sLvIHSKgdMpG-?usp=sharing

---

## Notes
This is a low-fidelity, conceptual product design focused on clarity, security reasoning, and usability rather than UI polish or technical implementation.

---

## Author
[Dhwanil Bhavsar  ](https://www.linkedin.com/in/dhwanilll/?lipi=urn%3Ali%3Apage%3Ad_flagship3_people%3B8N8nmSX6TGeVEcyGWLGBkg%3D%3D)

