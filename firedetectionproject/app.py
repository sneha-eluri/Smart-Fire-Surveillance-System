from flask import Flask, request, jsonify
from webcam_fire_detection import main as run_webcam_detection
from detect import predict_fire
from main import handle_fire_detection
from store_log import log_detection
import os

app = Flask(__name__)

# 1️⃣ Endpoint to start real-time webcam fire detection
@app.route('/api/start-detection', methods=['POST'])
def start_detection():
    try:
        run_webcam_detection()
        return jsonify({"status": "Detection started"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# 2️⃣ Endpoint to detect fire from uploaded image
@app.route('/api/predict', methods=['POST'])
def predict_fire_image():
    file = request.files.get('image')
    if not file:
        return jsonify({"error": "No image uploaded"}), 400

    path = os.path.join('uploads', file.filename)
    os.makedirs('uploads', exist_ok=True)
    file.save(path)

    result = predict_fire(path)
    fire_detected = result == 'FIRE'

    # call the full pipeline
    handle_fire_detection(path, fire=fire_detected)

    return jsonify({"prediction": result})


# 3️⃣ Endpoint to fetch detection logs (for Dashboard Log screen)
@app.route('/api/logs', methods=['GET'])
def get_logs():
    import boto3
    dynamodb = boto3.resource('dynamodb', region_name="ap-south-1")
    table = dynamodb.Table("FireDetectionLogs")
    response = table.scan()
    return jsonify(response.get('Items', []))


# 4️⃣ Health check endpoint
@app.route('/', methods=['GET'])
def home():
    return jsonify({"message": "🔥 Smart Fire Surveillance Backend Active"})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
