import requests
from recipes_dataset import RECIPES

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "tinyllama"


def search_dataset(ingredients):
    ingredients = [i.lower().strip() for i in ingredients]

    for recipe in RECIPES:
        if all(i in recipe["ingredients"] for i in ingredients):
            return recipe

    return None


def ask_llm(ingredients):
    prompt = f"""
    Suggest a simple recipe using:
    {', '.join(ingredients)}

    Give recipe name and steps.
    """

    payload = {
        "model": MODEL_NAME,
        "prompt": prompt,
        "stream": False
    }

    res = requests.post(OLLAMA_URL, json=payload)
    return res.json()["response"]


def generate_recipe(ingredients):
    dataset_result = search_dataset(ingredients)

    if dataset_result:
        return {"source": "dataset", "data": dataset_result}

    llm_text = ask_llm(ingredients)

    return {"source": "tinyllama", "data": llm_text}
