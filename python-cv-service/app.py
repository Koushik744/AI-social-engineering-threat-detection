import cv2
import numpy as np
from flask import Flask, request, jsonify
import requests
import os

app = Flask(__name__)

# Node.js backend URL
NODE_BACKEND_URL = os.environ.get('NODE_BACKEND_URL', 'http://localhost:5000')

@app.route('/', methods=['GET'])
def index():
    return jsonify({"message": "AI Computer Vision Service is running. Visit /api/cv/status for health check."})

@app.route('/api/cv/status', methods=['GET'])
def status():
    return jsonify({"status": "running", "service": "Women Safety CV AI"})

@app.route('/api/cv/analyze-frame', methods=['POST'])
def analyze_frame():
    # In a real scenario, this endpoint would receive a frame (image)
    # decode it via OpenCV, and pass it to a pre-trained TensorFlow/Keras model.
    # We will simulate a detection event here.

    target_user_id = request.json.get('userId')
    camera_id = request.json.get('cameraId')
    lat = request.json.get('latitude')
    lng = request.json.get('longitude')
    
    if not (target_user_id and lat and lng):
        return jsonify({"error": "Missing required location or user data"}), 400

    # SIMULATION:
    # 1. Decode frame
    # 2. Run object detection / gesture recognition models
    # 3. If threat detected:
    threat_detected = True # Hardcoded for simulation purposes
    
    if threat_detected:
        # Trigger SOS on Node.js backend
        payload = {
            "userId": target_user_id,
            "latitude": lat,
            "longitude": lng,
            "triggeredBy": "cctv_ai"
        }
        
        try:
            response = requests.post(f"{NODE_BACKEND_URL}/api/sos/trigger", json=payload)
            if response.status_code == 201:
                return jsonify({"message": "Threat detected and SOS triggered successfully."}), 200
            else:
                return jsonify({"error": "Failed to trigger SOS on Node backend."}), 500
        except Exception as e:
            return jsonify({"error": str(e)}), 500
            
    return jsonify({"message": "Frame analyzed. No threat detected."}), 200

if __name__ == '__main__':
    app.run(port=5001, debug=True)
