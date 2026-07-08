import logging
from groq import Groq
from app.core.config import settings

logger = logging.getLogger(__name__)

class GroqService:
    def __init__(self):
        self.api_key = settings.GROQ_API_KEY
        if not self.api_key:
            logger.warning("GROQ_API_KEY is not set in configuration.")
        self.client = Groq(api_key=self.api_key) if self.api_key else None

    def generate_response(self, message: str) -> str:
        if not self.client:
            return "Error: Groq client is not initialized. Please verify your GROQ_API_KEY in the backend configuration."
        try:
            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "system",
                        "content": "You are EchoRAG AI, a friendly and highly knowledgeable assistant. Provide useful, concise, and structured answers in markdown formatting."
                    },
                    {
                        "role": "user",
                        "content": message,
                    }
                ],
                model=settings.MODEL_NAME,
            )
            if chat_completion.choices and len(chat_completion.choices) > 0:
                content = chat_completion.choices[0].message.content
                if content:
                    return content
            return "Error: Empty response received from Groq."
        except Exception as e:
            logger.error(f"Error calling Groq API: {e}")
            return f"Error: Failed to generate response from Groq API ({str(e)})."

groq_service = GroqService()
