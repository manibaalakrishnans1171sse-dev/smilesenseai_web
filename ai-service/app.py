from flask import Flask, request, jsonify
import os
from smile_analysis import analyze_smile

app = Flask(__name__)

# Assumed path relative to where Node.js backend saves files. 
# Alternatively, Node.js passes an absolute path.
BACKEND_UPLOADS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'backend')

@app.route('/analyze-smile', methods=['POST'])
def analyze_smile_endpoint():
    data = request.get_json()

    if not data or 'imagePath' not in data:
        return jsonify({"error": "No imagePath provided in request body"}), 400

    image_path = data['imagePath']
    
    # Clean the path if the backend prefixes it with '/uploads/'
    if image_path.startswith('/'):
        image_path = image_path[1:]

    absolute_image_path = os.path.join(BACKEND_UPLOADS_DIR, image_path)

    # Convert paths contextually based on where things run
    if not os.path.exists(absolute_image_path):
        # Fallback for direct absolute paths passed by user
        absolute_image_path = image_path 

    try:
        results = analyze_smile(absolute_image_path)
        
        if "error" in results:
            return jsonify(results), 400
            
        return jsonify(results), 200

    except Exception as e:
        print(f"Server Error during analysis: {str(e)}")
        return jsonify({"error": "Internal server error during analysis pipeline"}), 500

if __name__ == '__main__':
    # Ensure the annotated output directory exists
    os.makedirs(os.path.join(os.getcwd(), 'annotated'), exist_ok=True)
    print("SmileSense AI Processing Service running on port 5001...")
    # Run on port 5001 matching Node.js config
    app.run(host='0.0.0.0', port=5001, debug=True)
