import boto3
from datetime import datetime
from botocore.exceptions import ClientError

REGION = "ap-south-1"  # update if your resources are in a different region
TABLE_NAME = "FireDetectionLogs"  # DynamoDB table name

def log_detection(status, filename):
    try:
        dynamodb = boto3.resource('dynamodb', region_name=REGION)
        table = dynamodb.Table(TABLE_NAME)
        timestamp = datetime.utcnow().isoformat()

        table.put_item(Item={
            'timestamp': timestamp,
            'status': status,
            'image': filename
        })

        print(f"✅ Logged to DynamoDB: [{timestamp}] - {status} - {filename}")
        return True
    except ClientError as e:
        print(f"❌ Error logging to DynamoDB: {e}")
        return False

# Test the function directly
if __name__ == "__main__":
    # You can change the filename and status here
    log_detection("FIRE", "test-uploads/fire.100.png")
