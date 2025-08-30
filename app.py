from flask import Flask, render_template, request, jsonify
import random
import json

app = Flask(__name__)

# Load mock data
with open("data/careers.json") as f:
    CAREERS = json.load(f)

with open("data/courses.json") as f:
    COURSES = json.load(f)

with open("data/mentors.json") as f:
    MENTORS = json.load(f)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json.get("message", "").lower()

    # Simple keyword-based career suggestion (mock AI)
    if "math" in user_input:
        career = "Data Scientist"
    elif "drawing" in user_input or "art" in user_input:
        career = "Graphic Designer"
    elif "government" in user_input:
        career = "Civil Services"
    else:
        career = random.choice(list(CAREERS.keys()))

    response = {
        "career": career,
        "skills": CAREERS[career]["skills"],
        "courses": COURSES.get(career, []),
        "mentors": MENTORS.get(career, [])
    }
    return jsonify(response)

if __name__ == "__main__":
    app.run(debug=True)
