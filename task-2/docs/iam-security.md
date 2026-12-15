# IAM and Security

IAM (Identity and Access Management) controls who can access which resources in GCP and what they are allowed to do.

## Main Concepts
- Principals - who is accessing (a user, group or service account).
- Roles - a bundle of permissions.
- Permissions - specific actions like creating a VM or reading a bucket.
- Service Accounts - accounts used by apps or VMs instead of people.

## Types of Roles
- Basic roles - Owner, Editor, Viewer
- Predefined roles - made by Google for specific services
- Custom roles - when we want to pick exact permissions ourselves

Least privilege means giving users only the permissions they actually need, and keeping keys private is super importent.
