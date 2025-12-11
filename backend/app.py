from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # This will enable CORS for all routes

# In-memory database
jobs = [
    {"id": 1, "title": "Software Engineer", "location": "Jakarta"},
    {"id": 2, "title": "Product Manager", "location": "Bandung"}
]
next_id = 3

@app.route('/')
def home():
    return "CV Screening App Backend"

# Endpoint to get all job openings
@app.route('/jobs', methods=['GET'])
def get_jobs():
    return jsonify(jobs)

# Endpoint to create a new job opening
@app.route('/jobs', methods=['POST'])
def create_job():
    global next_id
    data = request.get_json()
    if not data or not 'title' in data or not 'location' in data:
        return jsonify({"error": "Missing title or location"}), 400

    new_job = {
        "id": next_id,
        "title": data['title'],
        "location": data['location']
    }
    jobs.append(new_job)
    next_id += 1
    return jsonify(new_job), 201

# Placeholder for uploading a CV
@app.route('/cv/upload', methods=['POST'])
def upload_cv():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    # Process the file...
    return jsonify({"message": f"CV {file.filename} uploaded successfully"})

if __name__ == '__main__':
    app.run(debug=True)
