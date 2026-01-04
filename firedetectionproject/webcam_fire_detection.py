import cv2
import os
import numpy as np
from tensorflow.keras.models import load_model
from main import handle_fire_detection  # AWS pipeline

# ---------------- CONFIG ----------------
MODEL_PATH = 'Fire-Detection-Model.h5'
THRESHOLD = 0.35          # 🔻 Lowered threshold for small fire
CHECK_EVERY_N_FRAMES = 5
FIRE_PERSISTENCE = 3      # Fire must appear in 3 checks
# ----------------------------------------

model = load_model(MODEL_PATH)

def preprocess_frame(frame):
    img = cv2.resize(frame, (64, 64))
    img = img / 255.0
    img = np.expand_dims(img, axis=0)
    return img

def detect_fire(frame):
    img = preprocess_frame(frame)
    prediction = model.predict(img, verbose=0)[0][0]
    return prediction, prediction >= THRESHOLD

def main():
    cap = cv2.VideoCapture(0)

    if not cap.isOpened():
        print("❌ Error: Could not open webcam.")
        return

    os.makedirs('detected_frames', exist_ok=True)

    frame_count = 0
    fire_counter = 0
    fire_confirmed = False

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_count += 1

        label = "✅ No Fire"
        color = (0, 255, 0)

        # Run detection every N frames
        if frame_count % CHECK_EVERY_N_FRAMES == 0:

            # 🎯 Crop center ROI to focus on flame
            h, w, _ = frame.shape
            roi = frame[int(h*0.25):int(h*0.75), int(w*0.25):int(w*0.75)]

            confidence, fire_detected = detect_fire(roi)
            print(f"Confidence: {confidence:.2f}")

            if fire_detected:
                fire_counter += 1
            else:
                fire_counter = 0
                fire_confirmed = False

            # 🔁 Fire persistence check
            if fire_counter >= FIRE_PERSISTENCE:
                fire_confirmed = True

            img_type = "fire" if fire_confirmed else "no_fire"
            img_path = f'detected_frames/{img_type}_{frame_count}.png'
            cv2.imwrite(img_path, frame)

            if fire_confirmed:
                print("🔥🔥 FIRE CONFIRMED!")
                handle_fire_detection(img_path, fire=True)
            else:
                print("✅ No fire detected.")
                handle_fire_detection(img_path, fire=False)

        if fire_confirmed:
            label = "🔥 FIRE DETECTED"
            color = (0, 0, 255)

        cv2.putText(frame, label, (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, color, 2)

        cv2.imshow("🔥 Fire Detection Webcam", frame)

        if cv2.waitKey(1) & 0xFF == ord('q'):
            break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
