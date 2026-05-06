# Infra — Terraform

GCP infrastructure for Anchor. Modules are reusable; environments compose them.

## Layout

```
infra/
├── modules/        Reusable building blocks (cloud-run, cloud-sql, pubsub, ...)
├── envs/
│   └── prod/       Composes modules for production
└── scripts/
    ├── bootstrap.sh   First-time GCP project setup
    └── enable-apis.sh
```

## First-time setup

1. Create the GCP project (`anchor-prod` or your slug).
2. Set the active project: `gcloud config set project anchor-prod`.
3. Run `infra/scripts/enable-apis.sh` to turn on Cloud Run, Cloud SQL, KMS, Secret Manager, Pub/Sub, Cloud Scheduler, Vertex AI, Artifact Registry.
4. Create a GCS bucket for Terraform state, configure `envs/prod/backend.tf` to point at it.
5. `cd infra/envs/prod && terraform init && terraform plan`.

## Conventions

- **State in GCS.** Never local state.
- **Secrets in Secret Manager**, not in `tfvars`.
- **One environment per directory** under `envs/`. Currently only `prod`; add `staging/` when there's a real reason.
- **Modules generic, environments specific.** If it has a hardcoded project ID, it belongs in an environment, not a module.

## Status

This directory is scaffolded but unfinished — module bodies and the `envs/prod/` composition need to be written before first deploy. See `docs/decisions/` for the stack rationale.
