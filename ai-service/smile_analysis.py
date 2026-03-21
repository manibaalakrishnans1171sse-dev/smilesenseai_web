import cv2
import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
import numpy as np
import math
import os
import sys

# Append current directory to path if standard imports fail
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from ai_engine.heatmap_generator import generate_smile_heatmap, generate_ai_interpretation

LANDMARKS = {
    "left_eye": 33,
    "right_eye": 263,
    "nose_tip": 1,
    "upper_lip": 13,
    "lower_lip": 14,
    "lip_left": 61,
    "lip_right": 291,
    "chin": 152
}

def get_point(landmarks, index, width, height):
    lm = landmarks[index]
    return int(lm.x * width), int(lm.y * height)

def distance(p1, p2):
    return np.linalg.norm(np.array(p1) - np.array(p2))

def calculate_angle(p1, p2):
    angle = math.degrees(math.atan2(p2[1] - p1[1], p2[0] - p1[0]))
    return angle

def smile_arc(p_left, p_center, p_right):
    v1 = np.array(p_left) - np.array(p_center)
    v2 = np.array(p_right) - np.array(p_center)
    cos_angle = np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))
    angle = np.degrees(np.arccos(cos_angle))
    return angle

def classify_gum_exposure(value):
    if value < 2:
        return "Normal"
    elif value < 4:
        return "Mild Gummy Smile"
    elif value < 6:
        return "Moderate Gummy Smile"
    else:
        return "Severe Gummy Smile"

def analyze_smile(image_path):
    if not os.path.exists(image_path):
        return {"error": f"Image file not found at {image_path}"}

    image = cv2.imread(image_path)

    if image is None:
        return {"error": "Failed to load image"}

    h, w, _ = image.shape
    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    # Initialize Modern MediaPipe Task Vision API
    base_options = python.BaseOptions(model_asset_path=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'face_landmarker.task'))
    options = vision.FaceLandmarkerOptions(base_options=base_options, num_faces=1)
    
    with vision.FaceLandmarker.create_from_options(options) as landmarker:
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        results = landmarker.detect(mp_image)

        if not results.face_landmarks:
            return {"error": "No face detected in image"}

        face_landmarks = results.face_landmarks[0]

        left_eye = get_point(face_landmarks, LANDMARKS["left_eye"], w, h)
        right_eye = get_point(face_landmarks, LANDMARKS["right_eye"], w, h)
        lip_left = get_point(face_landmarks, LANDMARKS["lip_left"], w, h)
        lip_right = get_point(face_landmarks, LANDMARKS["lip_right"], w, h)
        upper_lip = get_point(face_landmarks, LANDMARKS["upper_lip"], w, h)
        lower_lip = get_point(face_landmarks, LANDMARKS["lower_lip"], w, h)
        chin = get_point(face_landmarks, LANDMARKS["chin"], w, h)

        # Inter Pupillary Distance
        ipd = distance(left_eye, right_eye)

        # Smile Width
        smile_width = distance(lip_left, lip_right)

        # Face midline
        face_mid_x = int((left_eye[0] + right_eye[0]) / 2)

        # Lip center
        lip_center = (
            int((upper_lip[0] + lower_lip[0]) / 2),
            int((upper_lip[1] + lower_lip[1]) / 2)
        )

        # Midline deviation
        midline_deviation = abs(lip_center[0] - face_mid_x)

        # Occlusal cant
        occlusal_cant = calculate_angle(lip_left, lip_right)

        # Lip deviation 
        lip_deviation = abs(distance(lip_left, lip_center) - distance(lip_right, lip_center))

        # Tooth exposure
        tooth_exposure = distance(upper_lip, lower_lip)
        
        # Approximate gum exposure
        # Assuming gum region is slightly above upper lip. 
        # For simplicity, using a proportional estimate from upper lip to nose as proxy if actual gum points aren't visible,
        # but the prompt suggested measuring vertical distance. We will just use the distance from upper lip to a slightly higher point (approx point 0)
        upper_gum_ref = get_point(face_landmarks, 0, w, h)
        gum_exposure = distance(upper_lip, upper_gum_ref)
        gum_exposure_level = classify_gum_exposure(gum_exposure)

        # Smile Arc Angle
        smile_arc_angle = smile_arc(lip_left, upper_lip, lip_right)

        # Lip Symmetry Ratio
        left_height = abs(lip_left[1] - upper_lip[1])
        right_height = abs(lip_right[1] - upper_lip[1])
        # Prevent division by zero
        if right_height == 0:
            right_height = 0.1
        lip_symmetry_ratio = left_height / right_height

        # Clinical Smile Score
        # Midline deviation normalized against IPD
        # Prevent division by zero if eyes aren't separated or detected
        ipd_safe = float(max(float(ipd), 1.0))

        # Symmetry score (ChatGPT logic)
        score_calc = 100.0 - (float(midline_deviation) / ipd_safe) * 100.0
        symmetry_score = float(max(0.0, min(100.0, float(score_calc))))

        midline_deviation_normalized = (float(midline_deviation) / ipd_safe) * 100.0
        # Lip symmetry error
        lip_symmetry_error = abs(1.0 - float(lip_symmetry_ratio)) * 100.0
        
        clinical_score = (
            0.4 * max(0.0, 100.0 - midline_deviation_normalized) +
            0.3 * max(0.0, 100.0 - abs(float(occlusal_cant))) +
            0.3 * max(0.0, 100.0 - lip_symmetry_error)
        )
        clinical_score = float(max(0.0, min(100.0, float(clinical_score))))

        # Collect raw metrics for heatmap engine
        # Using f-string formatting to round to 2 decimals to avoid round() overload issues in linter
        raw_metrics = {
            "symmetryScore": float(f"{symmetry_score:.2f}"),
            "midlineDeviation": float(f"{midline_deviation:.2f}"),
            "occlusalCant": float(f"{abs(float(occlusal_cant)):.2f}"),
            "smileWidth": float(f"{smile_width:.2f}"),
            "lipDeviation": float(f"{lip_deviation:.2f}"),
            "gumExposure": float(f"{gum_exposure:.2f}"),
            "toothExposure": float(f"{tooth_exposure:.2f}"),
            "gumExposureLevel": gum_exposure_level,
            "lipSymmetryRatio": float(f"{lip_symmetry_ratio:.2f}"),
            "smileArcAngle": float(f"{smile_arc_angle:.2f}"),
            "clinicalSmileScore": float(f"{clinical_score:.2f}"),
        }

        # Collect pixel landmarks for heatmap mapping
        face_landmarks_pixels = {
            "lip_left": lip_left,
            "lip_right": lip_right,
            "upper_lip": upper_lip,
            "lower_lip": lower_lip,
            "face_mid_x": face_mid_x,
            "lip_center": lip_center
        }

        # Draw overlays
        cv2.line(image, left_eye, right_eye, (0, 255, 0), 2)
        cv2.line(image, (face_mid_x, 0), (face_mid_x, h), (255, 0, 0), 2)
        cv2.line(image, lip_left, lip_right, (0, 0, 255), 2)

        cv2.circle(image, lip_left, 4, (255, 0, 255), -1)
        cv2.circle(image, lip_right, 4, (255, 0, 255), -1)
        cv2.circle(image, upper_lip, 4, (0, 255, 255), -1)
        cv2.circle(image, lower_lip, 4, (0, 255, 255), -1)

        # Add text labels
        cv2.putText(image, f"Clinical Score: {clinical_score:.1f}", (30, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        cv2.putText(image, f"Smile Arc: {smile_arc_angle:.1f} deg", (30, 70), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
        cv2.putText(image, f"Gum Exposure: {gum_exposure_level}", (30, 100), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 0), 2)

        # Save annotated image
        filename = os.path.basename(image_path)
        base_name, ext = os.path.splitext(filename)
        annotated_filename = f"{base_name}_annotated{ext}"
        heatmap_filename = f"{base_name}_heatmap{ext}"
        
        # Save to /annotated/
        annotated_path = os.path.join(os.getcwd(), 'annotated', annotated_filename)
        cv2.imwrite(annotated_path, image)

        # Generate Heatmap and AI Interpretation
        heatmap_path = os.path.join(os.getcwd(), 'heatmaps', heatmap_filename)
        generate_smile_heatmap(image, face_landmarks_pixels, raw_metrics, heatmap_path)
        ai_interpretation = generate_ai_interpretation(raw_metrics)

        # Build Response
        response = raw_metrics.copy()
        response["annotatedImageUrl"] = f"/annotated/{annotated_filename}" # Frontend expectation
        response["heatmapImageUrl"] = f"/heatmaps/{heatmap_filename}"
        response["aiInterpretation"] = ai_interpretation

        return response
