terraform {
  required_version = ">= 1.9"

  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }

  backend "gcs" {
    # Set your state bucket via:
    #   terraform init -backend-config="bucket=your-project-tfstate"
    prefix = "terraform/anchor/prod"
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}
