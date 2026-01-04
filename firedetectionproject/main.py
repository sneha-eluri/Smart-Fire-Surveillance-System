from upload_to_s3 import upload_to_s3
from store_log import log_detection
from notify_sns import send_alert
from datetime import datetime
import os

def handle_fire_detection(img_path, fire=True):
    timestamp = datetime.utcnow().strftime("%Y%m%d%H%M%S")
    file_name = os.path.basename(img_path)
    s3_key = f"{'detected' if fire else 'no_fire'}/{file_name}"

    success = upload_to_s3(img_path, s3_key)
    if success:
        status = "FIRE" if fire else "NO_FIRE"
        log_detection(status, s3_key)
        msg = f"{'🔥 Fire' if fire else '✅ No fire'} detected. Image: {s3_key}"
        send_alert(msg)

