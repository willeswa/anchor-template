# Cloud Run service module.
# TODO: implement. See docs/conversations-v1-architecture.md for spec.

variable "project_id" { type = string }
variable "region" { type = string }
variable "service_name" { type = string }
variable "image" { type = string }
variable "min_instances" {
  type    = number
  default = 0
}
variable "max_instances" {
  type    = number
  default = 5
}

output "url" {
  value       = "https://${var.service_name}-placeholder.a.run.app"
  description = "Public URL of the Cloud Run service. Replace with the real google_cloud_run_v2_service.uri."
}
