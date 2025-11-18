# Simple Express App — Bootcamp Test

Small Express API used to validate the Bootcamp Platform:
- lint + test
- build container
- push artifact
- deploy to EC2/EKS (depending on platform)

## Endpoints

GET `/` → returns `{ message: "Bootcamp Platform OK" }`  
GET `/health` → returns `healthy`
