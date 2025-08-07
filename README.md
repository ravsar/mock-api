# Factory Dashboard Mock API

A Node.js Express server that generates random factory dashboard data using Faker.js.

## Features

- **GET /data** - Returns comprehensive factory dashboard data with random values
- **GET /health** - Health check endpoint
- **GET /** - API information and available endpoints
- CORS enabled for cross-origin requests
- Random data generation using @faker-js/faker

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Test the API:
```bash
curl http://localhost:3000/data
```

## AWS App Runner Deployment Guide

### Prerequisites

- AWS Account with appropriate permissions
- GitHub repository
- AWS CLI configured (optional but recommended)

### Step 1: Push Code to GitHub

1. Create a new GitHub repository
2. Initialize git and push your code:

```bash
git init
git add .
git commit -m "Initial commit: Factory Dashboard Mock API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2: Deploy with AWS App Runner

#### Option A: Using AWS Management Console

1. **Sign in to AWS Console**
   - Go to [AWS App Runner Console](https://console.aws.amazon.com/apprunner/)
   - Select your preferred region

2. **Create App Runner Service**
   - Click "Create service"
   - Choose "Source code repository"
   - Click "Continue"

3. **Connect Repository**
   - Select "GitHub" as provider
   - Click "Connect" to authorize AWS App Runner
   - Select your repository and branch (main)
   - Click "Next"

4. **Configure Build Settings**
   - Build command: Leave empty (App Runner will auto-detect)
   - Start command: `npm start`
   - Port: `3000`
   - Click "Next"

5. **Configure Service**
   - Service name: `factory-dashboard-mock-api`
   - CPU: `1 vCPU`
   - Memory: `2 GB`
   - Click "Next"

6. **Review and Create**
   - Review your configuration
   - Click "Create & deploy"

#### Option B: Using AWS CLI

1. **Install AWS CLI** (if not already installed):
```bash
# macOS
brew install awscli

# Or download from AWS website
```

2. **Configure AWS CLI**:
```bash
aws configure
```

3. **Create App Runner service**:
```bash
aws apprunner create-service \
  --service-name factory-dashboard-mock-api \
  --source-configuration '{
    "AuthenticationConfiguration": {
      "ConnectionArn": "YOUR_CONNECTION_ARN"
    },
    "CodeRepository": {
      "CodeConfiguration": {
        "ConfigurationSource": "API",
        "Runtime": "NODEJS_18"
      },
      "SourceCodeVersion": {
        "Type": "BRANCH",
        "Value": "main"
      },
      "RepositoryUrl": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME"
    }
  }' \
  --instance-configuration '{
    "Cpu": "1 vCPU",
    "Memory": "2 GB"
  }'
```

### Step 3: Verify Deployment

1. **Wait for Deployment**
   - App Runner will take 5-10 minutes to build and deploy
   - Monitor the deployment status in the console

2. **Get Service URL**
   - Once deployed, copy the service URL from the App Runner console
   - Format: `https://xxxxxxxxxx.us-east-1.awsapprunner.com`

3. **Test the API**
```bash
# Test health endpoint
curl https://YOUR_SERVICE_URL/health

# Test data endpoint
curl https://YOUR_SERVICE_URL/data
```

### Step 4: Environment Variables (Optional)

If you need to configure environment variables:

1. Go to your App Runner service in the console
2. Click "Configuration" tab
3. Click "Edit" under "Environment variables"
4. Add any required environment variables
5. Click "Save changes"

### Step 5: Custom Domain (Optional)

1. **Add Custom Domain**:
   - Go to your App Runner service
   - Click "Custom domains" tab
   - Click "Add domain"
   - Enter your domain name
   - Follow the DNS configuration instructions

2. **SSL Certificate**:
   - App Runner automatically provisions SSL certificates
   - No additional configuration required

## API Endpoints

### GET /
Returns API information and available endpoints.

### GET /health
Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2025-01-13T11:03:00Z"
}
```

### GET /data
Returns comprehensive factory dashboard data with random values.

**Response:** See the detailed JSON structure in the main requirements.

## Monitoring and Logs

1. **View Logs**:
   - Go to your App Runner service
   - Click "Logs" tab
   - View real-time application logs

2. **Set Up CloudWatch Alarms**:
   - Monitor service health
   - Set up alerts for errors
   - Track performance metrics

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check that `package.json` has correct dependencies
   - Verify Node.js version compatibility
   - Review build logs in App Runner console

2. **Runtime Errors**:
   - Check application logs
   - Verify environment variables
   - Test locally first

3. **CORS Issues**:
   - CORS is enabled by default
   - If issues persist, check client-side configuration

### Support

- [AWS App Runner Documentation](https://docs.aws.amazon.com/apprunner/)
- [AWS App Runner Pricing](https://aws.amazon.com/apprunner/pricing/)
- [GitHub Integration Guide](https://docs.aws.amazon.com/apprunner/latest/dg/manage-create.html)

## Next Steps

1. **Add Authentication**: Implement API key or JWT authentication
2. **Database Integration**: Connect to RDS or DynamoDB for persistent data
3. **Caching**: Add Redis for improved performance
4. **Monitoring**: Set up CloudWatch dashboards and alarms
5. **CI/CD**: Configure GitHub Actions for automated deployments
