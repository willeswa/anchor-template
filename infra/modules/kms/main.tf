# Cloud KMS module — symmetric key for OAuth refresh-token envelope encryption.
# TODO: implement google_kms_key_ring + google_kms_crypto_key (rotation 90d).

variable "project_id" { type = string }
variable "region" { type = string }
