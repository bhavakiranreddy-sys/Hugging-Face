from fastapi import APIRouter, HTTPException
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.groq_service import groq_service

router = APIRouter(prefix="/api")

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    response_text = groq_service.generate_response(request.message)
    
    if response_text.startswith("Error:"):
        raise HTTPException(status_code=500, detail=response_text)
        
    return ChatResponse(response=response_text)
