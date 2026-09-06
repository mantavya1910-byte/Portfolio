import json
import boto3
import os

# AWS Lambda Serverless Visitor Telemetry Function
# Connects to DynamoDB table 'ResumeTelemetry' to increment and fetch edge request count

dynamodb = boto3.resource('dynamodb')
table_name = os.environ.get('TELEMETRY_TABLE', 'ResumeTelemetry')
table = dynamodb.Table(table_name)

def lambda_handler(event, context):
    try:
        # Atomic counter increment in DynamoDB
        response = table.update_item(
            Key={'id': 'site_visitors'},
            UpdateExpression='ADD visit_count :inc',
            ExpressionAttributeValues={':inc': 1},
            ReturnValues='UPDATED_NEW'
        )
        
        count = int(response['Attributes']['visit_count'])
        
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*', # Enable CORS for frontend requests
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'GET,POST,OPTIONS'
            },
            'body': json.dumps({
                'visitor_count': count,
                'status': 'success',
                'source': 'AWS Serverless Edge'
            })
        }
    except Exception as e:
        print(f"Error updating visitor telemetry: {str(e)}")
        return {
            'statusCode': 500,
            'headers': {
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': 'Internal server error',
                'message': str(e)
            })
        }
