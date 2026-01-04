# 🔥 Smart Fire Surveillance System using AI & Cloud

A real-time **AI-powered fire and smoke detection system** that uses CCTV video streams and cloud services to detect fire incidents early and send instant alerts.  
The system combines **Computer Vision, Deep Learning, and AWS Cloud** to improve fire safety and response time.

---

## 📌 Problem Statement

Traditional fire detection systems rely on smoke or heat sensors, which:
- Detect fire at a later stage
- Cover limited areas
- Cannot visually confirm fire incidents

There is a need for a **real-time visual fire detection system** that works using existing CCTV infrastructure and provides instant alerts.

---

## 💡 Proposed Solution

This project introduces a **Smart Fire Surveillance System** that:
- Uses **AI (CNN models)** to detect fire and smoke from live video
- Processes CCTV feeds in real time
- Sends **instant cloud-based alerts** using AWS SNS
- Displays detection results on a **web dashboard**

---

## 🏗️ System Architecture Overview

The system is divided into three major components:
<img width="580" height="684" alt="image" src="https://github.com/user-attachments/assets/d6af6d8d-8404-4b07-a312-ab3d19629418" />


---

## 📁 Module Description

### 🔹 Fire Detection Module (`firedetectionproject/`)
- Captures real-time video using OpenCV
- Extracts frames from video streams
- Preprocesses frames (resize, normalization)
- Uses a trained **CNN model** to detect fire or smoke

---

### 🔹 Backend / API Module (`api/`)
- Receives detection results from AI module
- Triggers alerts using **AWS SNS**
- Manages logs and detection events
- Acts as a bridge between AI model and UI

---

### 🔹 Web Dashboard (`ui/`)
- Displays live fire detection status
- Shows alert notifications
- Maintains logs with timestamps
- Provides system monitoring interface

---

## ⚙️ Working of the System (Step-by-Step)

1. **Video Capture**  
   CCTV camera or webcam captures real-time video.

2. **Frame Extraction**  
   Video stream is converted into frames using OpenCV.

3. **Image Preprocessing**  
   Frames are resized and enhanced to improve detection accuracy.

4. **AI-Based Fire Detection**  
   CNN model classifies each frame as fire, smoke, or normal.

5. **Alert Triggering**  
   If detection confidence crosses a threshold, an alert is triggered.

6. **Cloud Notification**  
   AWS SNS sends real-time email/SMS alerts.

7. **Dashboard Update**  
   Detection results are displayed on the web dashboard.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
Python | Core application logic and backend development |
Flask | Backend framework to build REST APIs |
Flask-CORS | Enables secure communication between frontend and backend |
OpenCV | Video capture and frame processing |
CNN / Deep Learning | Fire and smoke detection from video frames |
AWS SNS | Sending real-time email and SMS alerts |
AWS EC2 / AWS Lambda | Backend deployment and execution |
HTML / CSS / React | Web-based monitoring dashboard |
GitHub | Version control and project collaboration |


---

## ✅ Features

- Real-time fire and smoke detection
- Early warning system
- Visual confirmation using CCTV
- Cloud-based alert system
- Scalable and modular architecture
- Web-based monitoring dashboard

---

## ⚠️ Limitations

- Detection accuracy depends on camera quality
- Performance may vary in low-light conditions
- Model accuracy depends on training dataset

---

## 🚀 Future Enhancements

- Mobile app for alerts
- Multi-camera support
- Fire severity classification
- Smoke density estimation
- Integration with emergency services

---

## 🔐 Security & Privacy

- No AWS access keys are stored in the repository
- Sensitive credentials are managed using environment variables
- `.gitignore` is used to prevent accidental key exposure

---

## 👨‍💻 Author

**Anirudh Deshpande**  
Final Year Engineering Student  
Specialization: CSE(DS) 
Other Skills: AWS, Linux, SpringBoot, JAVA, SQl.

---

## 📎 License

This project is developed for **academic and research purposes**.
