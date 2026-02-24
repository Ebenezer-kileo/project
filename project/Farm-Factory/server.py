from flask import Flask, send_from_directory, request, jsonify
from flask_cors import CORS

app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)

@app.route("/")
def home():
    # serve the main html file (adjust name if different)
    return send_from_directory(".", "index.html")

# Example test route to confirm backend works
@app.route("/api/hello")
def hello():
    return jsonify({"message": "Server connected successfully!"})

if __name__ == "__main__":
    app.run(debug=True)
