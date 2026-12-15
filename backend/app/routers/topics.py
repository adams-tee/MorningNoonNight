from fastapi import APIRouter, HTTPException
from app.services.bible_service import (
    get_all_topics,
    get_topic_details
)
import httpx

router = APIRouter(
    prefix="/api/v2/topics",
    tags=["Biblical Topics"]
)


@router.get("")
async def list_topics():

    try:
        return await get_all_topics()

    except httpx.HTTPError:
        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve topics"
        )


@router.get("/{topic}")
async def retrieve_topic(topic: str):

    try:
        # Retrieve available topics from Bible API
        available_topics = await get_all_topics()
        available_topics = available_topics["topics"]

        # Validate selected topic
        if topic not in available_topics:
            raise HTTPException(
                status_code=404,
                detail=f"Topic '{topic}' is not available"
            )

        # Retrieve content for the selected topic
        return await get_topic_details(topic)

    except httpx.HTTPStatusError as error:

        if error.response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail="Topic not found"
            )

        raise HTTPException(
            status_code=502,
            detail="Bible API request failed"
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Unable to connect to Bible API"
        )