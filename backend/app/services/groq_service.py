import json
import logging
import httpx
from typing import Dict, Any, Optional
from app.config import settings

logger = logging.getLogger("GroqService")

class GroqService:
    def __init__(self):
        self.api_key = settings.GROQ_API_KEY
        self.model = settings.GROQ_MODEL
        self.api_url = "https://api.groq.com/openai/v1/chat/completions"

    async def generate_json(self, prompt: str, system_prompt: Optional[str] = None) -> Dict[str, Any]:
        """Calls Groq API requesting JSON format. Handles fallback gracefully."""
        if not self.api_key:
            logger.warning("GROQ_API_KEY not set. Using smart heuristic fallback.")
            return {}

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        
        messages.append({
            "role": "user", 
            "content": f"{prompt}\n\nIMPORTANT: Respond strictly in valid JSON format."
        })

        payload = {
            "model": self.model,
            "messages": messages,
            "temperature": 0.2,
            "response_format": {"type": "json_object"}
        }

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(self.api_url, headers=headers, json=payload)
                if response.status_code == 200:
                    data = response.json()
                    content = data["choices"][0]["message"]["content"]
                    return json.loads(content)
                else:
                    logger.error(f"Groq API error {response.status_code}: {response.text}")
                    return {}
        except Exception as e:
            logger.exception(f"Exception invoking Groq API: {e}")
            return {}

    async def generate_text(self, prompt: str, system_prompt: Optional[str] = None) -> str:
        """Calls Groq API for standard text generation (Cover letters, Emails, Roadmaps)."""
        if not self.api_key:
            return "Groq API key not configured. Generated response fallback."

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})

        payload = {
            "model": self.model,
            "messages": messages,
            "temperature": 0.4
        }

        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(self.api_url, headers=headers, json=payload)
                if response.status_code == 200:
                    data = response.json()
                    return data["choices"][0]["message"]["content"].strip()
                return "AI text generation temporarily unavailable."
        except Exception as e:
            logger.exception(f"Groq text generation error: {e}")
            return "AI text generation error."

groq_service = GroqService()
