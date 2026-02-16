# Use Python 3.9
FROM python:3.9

# Set the working directory
WORKDIR /code

# Install ffmpeg (Critical for Librosa to process audio)
RUN apt-get update && apt-get install -y ffmpeg

#  we will  Copy requirements and install them
COPY ./requirements.txt /code/requirements.txt
RUN pip install --no-cache-dir --upgrade -r /code/requirements.txt

# Copy the rest of the code
COPY . /code

# Creatd a writable directory for uploads (Fixes permission errors)
RUN mkdir -p /code/static/uploads && chmod 777 /code/static/uploads

# Hugging Face Spaces expects the app to run on port 7860
CMD ["gunicorn", "-b", "0.0.0.0:7860", "app:app"]