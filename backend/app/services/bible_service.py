import os
import httpx

from dotenv import load_dotenv
from urllib.parse import quote

load_dotenv()

BASE_URL = os.environ["BIBLE_API_BASE_URL"].rstrip("/")
API_KEY = os.environ["BIBLE_API_KEY"]

HEADERS = {
    "x-api-key": API_KEY,
    "Accept": "application/json"
}


async def get_all_topics():

    async with httpx.AsyncClient(timeout=15.0) as client:

        response = await client.get(
            f"{BASE_URL}/api/v2/topics",
            headers=HEADERS
        )

        response.raise_for_status()

        return response.json()


async def get_topic_details(topic: str):

    encoded_topic = quote(topic, safe="")

    async with httpx.AsyncClient(timeout=15.0) as client:

        response = await client.get(
            f"{BASE_URL}/api/v2/topics/{encoded_topic}",
            headers=HEADERS
        )

        response.raise_for_status()

        return response.json()