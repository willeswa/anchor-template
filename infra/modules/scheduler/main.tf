# Cloud Scheduler module — cron jobs that hit /cron/* endpoints with OIDC.
# TODO: implement google_cloud_scheduler_job for daily-digest, refresh-watches, expire-snoozes.

variable "project_id" { type = string }
variable "region" { type = string }
variable "api_url" { type = string }
