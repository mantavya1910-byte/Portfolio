#!/bin/bash
set -e

BUCKET_NAME=$1
DISTRIBUTION_ID=$2

if [ -z "$BUCKET_NAME" ]; then
  echo "Usage: ./aws/deploy.sh <BUCKET_NAME> [DISTRIBUTION_ID]"
  exit 1
fi

echo "=========================================="
echo "  AWS Resume Website - Deployment Script  "
echo "=========================================="

echo "[1/3] Building production assets with Vite..."
npm run build

echo "[2/3] Syncing dist/ to AWS S3 bucket: s3://$BUCKET_NAME..."
aws s3 sync dist/ "s3://$BUCKET_NAME" --delete

if [ -n "$DISTRIBUTION_ID" ]; then
  echo "[3/3] Invalidating CloudFront cache: $DISTRIBUTION_ID..."
  aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*"
else
  echo "[3/3] Skipped CloudFront invalidation (No distribution ID specified)."
fi

echo "=========================================="
echo "  Deployment Completed Successfully!     "
echo "=========================================="
