# IAM and Security

Identity and Access Management (IAM) is the system in Google Cloud that controls who has access to which resources and what actions they are allowed to do. Without IAM anyone with access to a project could accidentally delete or change important things.

## Main Concepts
- Principals: Who is requesting access, like a Google account user, a group, or a service account.
- Roles: A group of permissions bundled together so we dont have to assign every single permission manually.
- Permissions: Specific actions like creating a VM or reading a storage bucket.
- Service Accounts: Special accounts used by applications or VMs instead of human users to talk to other GCP services securely.

## Types of Roles
- Basic roles: Broad roles like Owner, Editor and Viewer.
- Predefined roles: Roles created by Google for specific services with more focused permissions.
- Custom roles: Roles we create ourselves when predefined ones dont match what we need.

A key security rule in IAM is the principle of least privilege, which basically means giving users only the exact permissions they need to do their work and nothing extra. Keeping credentials and keys private is also super importent.
