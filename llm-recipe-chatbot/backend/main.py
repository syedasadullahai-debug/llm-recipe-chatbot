from fastapi import FastAPI
from pydantic import BaseModel
from llm_engine import generate_recipe
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RecipeInput(BaseModel):
    ingredients: list[str]


@app.get("/")
def home():
    return {"message": "TinyLLM Recipe API Running"}


@app.post("/recipe")
def recipe_api(data: RecipeInput):
    result = generate_recipe(data.ingredients)
    return result
