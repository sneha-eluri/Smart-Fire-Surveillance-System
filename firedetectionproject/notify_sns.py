import boto3
from botocore.exceptions import ClientError

REGION = "ap-south-1"  # Update if different
TOPIC_ARN = "arn:aws:sns:ap-south-1:590184036932:FireAlertTopic"  # Replace with your real ARN

def send_alert(message):
    try:
        sns = boto3.client('sns', region_name=REGION)
        sns.publish(
            TopicArn=TOPIC_ARN,
            Message=message,
            Subject='🔥 Fire Detection Alert'
        )
        print(f"📣 SNS Alert sent: {message}")
        return True
    except ClientError as e:
        print(f"❌ Failed to send SNS alert: {e}")
        return False

# Test it directly
if __name__ == "__main__":
    send_alert("🚨 Fire detected in image: fire.100.png")

