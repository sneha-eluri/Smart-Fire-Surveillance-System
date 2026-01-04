import boto3
from botocore.exceptions import NoCredentialsError, ClientError

S3_BUCKET = "fire-detection-logs"  # <-- corrected bucket name (all lowercase)
REGION = "ap-south-1"

def upload_to_s3(local_file_path, s3_key, bucket=S3_BUCKET):
    try:
        s3 = boto3.client('s3', region_name=REGION)
        s3.upload_file(local_file_path, bucket, s3_key)
        print(f"✅ Uploaded {local_file_path} to s3://{bucket}/{s3_key}")
        return True
    except FileNotFoundError:
        print(f"❌ File not found: {local_file_path}")
    except NoCredentialsError:
        print("❌ AWS credentials not found. Run `aws configure`.")
    except ClientError as e:
        print(f"❌ Upload failed: {e}")
    return False

if __name__ == "__main__":
    local_file = r"C:\Users\aniru\OneDrive\Desktop\firedetectionproject\firedataset\test\fire\fire.100.png"
    s3_key = "test-uploads/fire.100.png"
    success = upload_to_s3(local_file, s3_key)
    if success:
        print("Test upload successful!")
    else:
        print("Test upload failed.")

