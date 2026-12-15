const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getTopics() {
  const response = await fetch(
    `${BASE_URL}/api/v2/topics`
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve topics");
  }

  return response.json();
}

export async function getTopicDetails(topic) {
  const response = await fetch(
    `${BASE_URL}/api/v2/topics/${encodeURIComponent(topic)}`
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve topic details");
  }

  return response.json();
}