# Secret Manager module — declares secret slots, not values.
# TODO: implement google_secret_manager_secret for each entry in .env.example
# that requires a real value in production.

variable "project_id" { type = string }
