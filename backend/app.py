# app.py
from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
from io import BytesIO
import export_service  # simple import, not relative

app = Flask(__name__)
CORS(app)

@app.route('/api/resume/generate', methods=['POST'])
def generate_resume():
    data = request.get_json()
    fmt = request.args.get('format', 'pdf').lower()

    if not data:
        return jsonify({'error': 'No resume data provided.'}), 400

    try:
        if fmt == 'docx':
            bytes_out = export_service.generate_docx(data)
            return send_file(
                BytesIO(bytes_out),
                as_attachment=True,
                download_name=f"{data.get('name','resume')}.docx",
                mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            )
        else:
            bytes_out = export_service.generate_pdf(data)
            return send_file(
                BytesIO(bytes_out),
                as_attachment=True,
                download_name=f"{data.get('name','resume')}.pdf",
                mimetype='application/pdf'
            )
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=5001, debug=True)
