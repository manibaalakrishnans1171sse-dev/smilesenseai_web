import math
import numpy as np

def calculate_distance(p1, p2):
    """Calculate Euclidean distance between two points."""
    return math.sqrt((p2[0] - p1[0])**2 + (p2[1] - p1[1])**2)

def calculate_midpoint(p1, p2):
    """Calculate the midpoint between two points."""
    return (int((p1[0] + p2[0]) / 2), int((p1[1] + p2[1]) / 2))

def calculate_angle(p1, p2):
    """Calculate the angle (in degrees) of the line passing through p1 and p2."""
    dx = p2[0] - p1[0]
    dy = p2[1] - p1[1]
    angle_rad = math.atan2(dy, dx)
    angle_deg = math.degrees(angle_rad)
    return angle_deg

def calculate_symmetry_score(midline_dev, occlusal_cant, lip_dev):
    """
    Compute a symmetry score between 0-100.
    Lower deviations and smaller angles yield higher scores.
    """
    # Normalize inputs (these are arbitrary weights for demonstration)
    # Assume midline deviation > 5mm is 0, occlusal cant > 5 degrees is 0.
    
    midline_penalty = min(abs(midline_dev) * 5, 30) # Max 30 point penalty
    cant_penalty = min(abs(occlusal_cant) * 6, 30)  # Max 30 point penalty 
    lip_penalty = min(abs(lip_dev) * 8, 40)         # Max 40 point penalty
    
    score = 100 - (midline_penalty + cant_penalty + lip_penalty)
    return max(0, round(score, 1))

def pixel_to_mm(pixels, reference_pixels, reference_mm=63.0):
    """
    Convert a pixel distance to millimeters based on a reference distance.
    (e.g., standard interpupillary distance ~63mm for adults)
    """
    if reference_pixels == 0:
        return 0
    return (pixels / reference_pixels) * reference_mm
