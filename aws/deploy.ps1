param (
    [Parameter(Mandatory=$true)]
    [string]$BucketName,
    
    [Parameter(Mandatory=$false)]
    [string]$DistributionId
)

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  AWS Resume Website - Deployment Script  " -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

# 1. Build the production bundle
Write-Host "[1/3] Building production assets with Vite..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Build failed. Aborting deployment." -ForegroundColor Red
    exit 1
}
Write-Host "Build complete: ./dist folder generated." -ForegroundColor Green

# 2. Sync to AWS S3
Write-Host "[2/3] Syncing dist/ to AWS S3 bucket: s3://$BucketName..." -ForegroundColor Yellow
aws s3 sync dist/ "s3://$BucketName" --delete

if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to sync to AWS S3. Please verify your AWS credentials and bucket name." -ForegroundColor Red
    exit 1
}
Write-Host "S3 synchronization complete." -ForegroundColor Green

# 3. Invalidate CloudFront Cache (if DistributionId provided)
if ($DistributionId) {
    Write-Host "[3/3] Invalidating CloudFront distribution cache: $DistributionId..." -ForegroundColor Yellow
    aws cloudfront create-invalidation --distribution-id $DistributionId --paths "/*"
    if ($LASTEXITCODE -eq 0) {
        Write-Host "CloudFront invalidation submitted successfully." -ForegroundColor Green
    } else {
        Write-Host "Warning: CloudFront invalidation failed. Old cached versions may take up to 24h to expire." -ForegroundColor Yellow
    }
} else {
    Write-Host "[3/3] Skipped CloudFront cache invalidation (No DistributionId passed)." -ForegroundColor Gray
}

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Deployment Completed Successfully!     " -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
