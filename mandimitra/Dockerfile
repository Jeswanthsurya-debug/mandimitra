FROM python:3.12-slim
ENV PYTHONUNBUFFERED=1 PROD=1 PORT=8080
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd -m app && chown -R app /app
USER app
CMD gunicorn -b :$PORT -w 1 --threads 8 app:app
