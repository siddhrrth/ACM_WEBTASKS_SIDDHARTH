# Cloud Storage

Google Cloud Storage is an object storage service in GCP used to store and access all kinds of files like images, backups, logs, videos or static website files. It is different from normal block storage because everything is stored as objects inside buckets.

## Main Concepts
- Buckets: Think of buckets like top level containers or folders that hold all our stored files. Every bucket needs a globally unique name.
- Objects: The actual files we upload into a bucket along with their metadata.
- Storage Classes: Different tiers we can pick depending on how often we plan to open or download the files, which also affects the pricing.

## Storage Classes
- Standard: Best for data that is accessed frequently.
- Nearline: Good for data accessed maybe once a month or less.
- Coldline: Meant for data accessed rarely, like once in a few months.
- Archive: Cheapest option for long term backups that we barely ever touch.

Cloud Storage also gives options for access control (public or private) and managing how long files are kept before deletion.
