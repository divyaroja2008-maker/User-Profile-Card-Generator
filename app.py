
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)

# Allow your GitHub Pages website to access Flask
CORS(
    app,
    resources={
        r"/profile": {
            "origins": "https://divyaroja2008-maker.github.io"
        }
    }
)

@app.route("/")
def home():
    return send_from_directory(".", "index.html")


@app.route("/style.css")
def css():
    return send_from_directory(".", "style.css")


@app.route("/script.js")
def javascript():
    return send_from_directory(".", "script.js")


@app.route("/profile", methods=["POST"])
def create_profile():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid JSON data"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    if not name or not bio or not image_url:
        return jsonify({"error": "All fields are required"}), 400

    if len(bio) > 200:
        return jsonify({
            "error": "Bio must not exceed 200 characters"
        }), 400

    if not image_url.startswith("https://"):
        return jsonify({
            "error": "Image URL must start with https://"
        }), 400

    return jsonify({
        "message": "Profile created successfully!",
        "profile": {
            "name": name,
            "bio": bio,
            "image_url": image_url
        }
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
