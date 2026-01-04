import boto3

dynamodb = boto3.resource('dynamodb')
s3 = boto3.client('s3')

TABLE_NAME = "FireDetectionLogs"
BUCKET_NAME = "fire-detection-logs"

def get_logs():
    table = dynamodb.Table(TABLE_NAME)
    response = table.scan()
    return response.get('Items', [])

def get_latest_alert():
    table = dynamodb.Table(TABLE_NAME)
    response = table.scan()
    items = response.get('Items', [])
    return items[-1] if items else None
