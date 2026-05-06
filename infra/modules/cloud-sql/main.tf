# Cloud SQL Postgres module.
# TODO: implement using google_sql_database_instance + google_sql_database.

variable "project_id" { type = string }
variable "region" { type = string }
variable "tier" {
  type    = string
  default = "db-f1-micro"
}
