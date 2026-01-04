from flask import Flask, jsonify
from flask_cors import CORS
from aws_utils import get_logs, get_latest_alert

app = Flask(__name__)
CORS(app)

@app.route("/api/logs")
def logs():
    return jsonify(get_logs())

@app.route("/api/latest")
def latest():
    return jsonify(get_latest_alert())

if __name__ == "__main__":
    app.run(debug=True)
