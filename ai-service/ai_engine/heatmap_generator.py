import cv2
import numpy as np
import os

def generate_ai_interpretation(metrics: dict) -> str:
    issues: list[str] = []
    
    # Midline evaluation based on normalized IPD distance or direct geometry
    if metrics['midlineDeviation'] > 1.5:
        issues.append("a noticeable midline deviation")
        
    # Occlusal Cant evaluation
    if metrics['occlusalCant'] > 2.0:
        issues.append(f"an occlusal cant of {metrics['occlusalCant']} degrees")
        
    # Lip Symmetry evaluation
    if abs(1.0 - metrics['lipSymmetryRatio']) > 0.15:
        issues.append("asymmetrical lip contours")
        
    # Gum Exposure lookup
    if "Gummy" in metrics['gumExposureLevel']:
        issues.append(f"{metrics['gumExposureLevel'].lower()}")

    if not issues:
        return "The smile features excellent symmetry with no significant deviations detected. Dental midline, occlusal cant, and lip contours are within ideal aesthetic ranges."
    
    # Avoiding slicing to satisfy pedantic linter
    count = len(issues)
    if count == 1:
        summary = issues[0]
    else:
        main_part = ", ".join(issues[i] for i in range(count - 1))
        summary = f"{main_part} and {issues[count - 1]}"
        
    base = f"The AI clinical analysis detected {summary} in the patient's smile architecture."
    
    base += " Routine follow-up or orthodontic review recommended."
    return base.capitalize()

def generate_smile_heatmap(image, face_landmarks_pixels, metrics, output_path):
    """
    Generates a heatmap overlay based on the smile symmetry metrics.
    High deviation -> Red
    Moderate -> Yellow
    Low -> Green
    """
    h, w, _ = image.shape
    heatmap_overlay = np.zeros((h, w, 3), dtype=np.uint8)

    lip_left = face_landmarks_pixels['lip_left']
    lip_right = face_landmarks_pixels['lip_right']
    upper_lip = face_landmarks_pixels['upper_lip']
    lower_lip = face_landmarks_pixels['lower_lip']
    face_mid_x = face_landmarks_pixels['face_mid_x']
    lip_center = face_landmarks_pixels['lip_center']

    # 1. Evaluate Midline Deviation for Color mapping
    mid_dev = metrics['midlineDeviation']
    if mid_dev < 1.0:
        mid_color = (0, 255, 0) # Green
    elif mid_dev < 2.5:
        mid_color = (0, 255, 255) # Yellow
    else:
        mid_color = (0, 0, 255) # Red

    # 2. Evaluate Occlusal Cant and Lip Symmetry for Color mapping
    cant = metrics['occlusalCant']
    lip_sym = abs(1.0 - metrics['lipSymmetryRatio'])
    
    if cant < 1.0 and lip_sym < 0.05:
        cant_color = (0, 255, 0)
    elif cant < 3.0 and lip_sym < 0.15:
        cant_color = (0, 255, 255)
    else:
        cant_color = (0, 0, 255)

    # Draw localized heat zones
    
    # Facial Midline vs Dental Midline
    cv2.line(heatmap_overlay, (face_mid_x, upper_lip[1]-60), (face_mid_x, lower_lip[1]+60), mid_color, 25)
    cv2.line(heatmap_overlay, (lip_center[0], upper_lip[1]-60), (lip_center[0], lower_lip[1]+60), mid_color, 25)
    
    # Outer Smile Boundaries / Arc
    cv2.line(heatmap_overlay, lip_left, upper_lip, cant_color, 20)
    cv2.line(heatmap_overlay, upper_lip, lip_right, cant_color, 20)
    cv2.line(heatmap_overlay, lip_left, lower_lip, cant_color, 20)
    cv2.line(heatmap_overlay, lower_lip, lip_right, cant_color, 20)

    # Blur the overlay heavily to create a gradient "heatmap" spread
    # Kernel size needs to be large for a smooth glowing effect
    blurred_heatmap = cv2.GaussianBlur(heatmap_overlay, (99, 99), 0)

    # Ensure output directory exists
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    # Blend original image with the heatmap
    alpha = 0.55
    # Only add weight where heatmap has color
    mask = bool_mask = np.any(blurred_heatmap > 0, axis=-1)
    
    blended = image.copy()
    # Manual alpha blending on the masked region using numpy
    # (image * (1-alpha) + heatmap * alpha)
    blended[mask] = (image[mask].astype(float) * (1 - alpha) + blurred_heatmap[mask].astype(float) * alpha).astype(np.uint8)

    cv2.imwrite(output_path, blended)
    return True
