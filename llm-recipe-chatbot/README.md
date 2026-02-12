#   TO RUN FULL PROJECT


## Step 1 — Install Ollama

Install from → ollama.com

Run:

ollama pull tinyllama




## Step 2 — Install Python Dependencies


pip install -r requirements.txt


## Step 3 — Run Backend

cd backend (in vs code  terminal / command prompt)

uvicorn main:app --reload



## Step 4 — Run Frontend

Open:


frontend/index.html


#  TEST

Input:

egg,onion

Output:
 Egg Onion Fry OR LLM generated recipe


#  Assignment Checklist Covered

 Local LLM
 Dataset Fine-tuning style
 FastAPI API
 JSON Response
 Chatbot UI
 Local runnable

