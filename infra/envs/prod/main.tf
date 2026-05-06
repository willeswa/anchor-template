# Anchor — production environment composition.
#
# This file wires the reusable modules under ../../modules into the prod stack.
# Modules are stubbed; fill them in before the first apply.

# module "kms" {
#   source     = "../../modules/kms"
#   project_id = var.project_id
#   region     = var.region
# }

# module "cloud_sql" {
#   source     = "../../modules/cloud-sql"
#   project_id = var.project_id
#   region     = var.region
#   tier       = "db-f1-micro"
# }

# module "secrets" {
#   source     = "../../modules/secrets"
#   project_id = var.project_id
# }

# module "api" {
#   source       = "../../modules/cloud-run"
#   project_id   = var.project_id
#   region       = var.region
#   service_name = "anchor-api"
#   image        = var.api_image
#   min_instances = 0
#   max_instances = 5
# }

# module "pubsub" {
#   source     = "../../modules/pubsub"
#   project_id = var.project_id
# }

# module "scheduler" {
#   source     = "../../modules/scheduler"
#   project_id = var.project_id
#   region     = var.region
#   api_url    = module.api.url
# }
