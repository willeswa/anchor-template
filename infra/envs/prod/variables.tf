variable "project_id" {
  description = "GCP project ID."
  type        = string
}

variable "region" {
  description = "Default region for regional resources."
  type        = string
  default     = "europe-west1"
}

variable "api_image" {
  description = "Full image URL for the anchor-api container (Artifact Registry path)."
  type        = string
}
