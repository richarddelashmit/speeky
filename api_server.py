import os
import io
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import uvicorn
from openai import OpenAI

app = FastAPI(title="MoodBurst TTS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

PERSONAS = {
    "sunny": {
        "name": "Sunny",
        "age": "Child (~8)",
        "gender": "Female",
        "voice": "nova",
        "description": "Bright, cheerful, high-pitched, innocent",
        "instruction": "Speak like a bright, cheerful 8-year-old girl. Your voice should be high-pitched, innocent, and full of wonder. Keep it natural and child-like with simple, enthusiastic delivery."
    },
    "pip": {
        "name": "Pip",
        "age": "Child (~8)",
        "gender": "Male",
        "voice": "echo",
        "description": "Energetic, boyish, excited",
        "instruction": "Speak like an energetic, excited 8-year-old boy. Your voice should be boyish, enthusiastic, and full of energy. Deliver words with natural childlike excitement."
    },
    "maya": {
        "name": "Maya",
        "age": "Adolescent (~14)",
        "gender": "Female",
        "voice": "shimmer",
        "description": "Warm, genuine, teenage inflection",
        "instruction": "Speak like a warm, genuine 14-year-old girl. Your voice should have natural teenage inflection, be conversational and authentic. Not too childish, not too adult."
    },
    "kai": {
        "name": "Kai",
        "age": "Adolescent (~14)",
        "gender": "Male",
        "voice": "ash",
        "description": "Laid-back, relaxed, youthful",
        "instruction": "Speak like a laid-back, relaxed 14-year-old boy. Your voice should be youthful and casual, with a cool, easy-going delivery."
    },
    "riley": {
        "name": "Riley",
        "age": "Older teen (~17)",
        "gender": "Neutral",
        "voice": "fable",
        "description": "Confident, articulate, nearly adult",
        "instruction": "Speak like a confident, articulate 17-year-old. Your voice should be nearly adult-sounding, self-assured, and clear. Gender-neutral delivery."
    },
    "sam": {
        "name": "Sam",
        "age": "Adult",
        "gender": "Neutral",
        "voice": "alloy",
        "description": "Warm, friendly, like a kind teacher",
        "instruction": "Speak like a warm, friendly teacher or caregiver. Your voice should be kind, patient, and reassuring. Clear and gentle delivery."
    },
    "luna": {
        "name": "Luna",
        "age": "Child (~6)",
        "gender": "Female",
        "voice": "nova",
        "description": "Sweet, soft-spoken, dreamy",
        "instruction": "Speak like a sweet, dreamy 6-year-old girl. Your voice should be very soft, gentle, and slightly whispery. Innocent and wonder-filled."
    },
    "max": {
        "name": "Max",
        "age": "Child (~10)",
        "gender": "Male",
        "voice": "echo",
        "description": "Bold, adventurous, confident",
        "instruction": "Speak like a bold, adventurous 10-year-old boy. Your voice should be confident and lively, like someone ready for an adventure."
    },
    "zoe": {
        "name": "Zoe",
        "age": "Adolescent (~12)",
        "gender": "Female",
        "voice": "shimmer",
        "description": "Bright, curious, enthusiastic",
        "instruction": "Speak like a bright, curious 12-year-old girl. Your voice should be enthusiastic and inquisitive, with natural pre-teen energy."
    },
    "alex": {
        "name": "Alex",
        "age": "Older teen (~16)",
        "gender": "Neutral",
        "voice": "alloy",
        "description": "Calm, thoughtful, mature",
        "instruction": "Speak like a calm, thoughtful 16-year-old. Your voice should be measured and mature for your age, with a gentle, reflective quality."
    },
    "jamie": {
        "name": "Jamie",
        "age": "Adult",
        "gender": "Neutral",
        "voice": "fable",
        "description": "Encouraging, patient, supportive",
        "instruction": "Speak like an encouraging, supportive adult. Your voice should be patient and nurturing, like a loving parent or therapist. Warm and steady delivery."
    }
}


def get_openai_client():
    base_url = os.environ.get("AI_INTEGRATIONS_OPENAI_BASE_URL")
    api_key = os.environ.get("AI_INTEGRATIONS_OPENAI_API_KEY")
    if not base_url or not api_key:
        return None
    return OpenAI(base_url=base_url, api_key=api_key)


@app.get("/api/health")
async def health():
    client = get_openai_client()
    return {
        "status": "ok",
        "tts_available": client is not None,
        "personas_count": len(PERSONAS)
    }


@app.get("/api/voices")
async def list_voices():
    return {
        "voices": [
            {
                "id": pid,
                "name": p["name"],
                "age": p["age"],
                "gender": p["gender"],
                "description": p["description"]
            }
            for pid, p in PERSONAS.items()
        ]
    }


class TTSRequest(BaseModel):
    text: str
    persona_id: str


@app.post("/api/tts")
async def text_to_speech(req: TTSRequest):
    client = get_openai_client()
    if not client:
        raise HTTPException(status_code=503, detail="TTS service not configured")

    persona = PERSONAS.get(req.persona_id)
    if not persona:
        raise HTTPException(status_code=400, detail=f"Unknown persona: {req.persona_id}")

    try:
        response = client.chat.completions.create(
            model="gpt-audio-mini",
            modalities=["text", "audio"],
            audio={"voice": persona["voice"], "format": "mp3"},
            messages=[
                {"role": "system", "content": persona["instruction"]},
                {"role": "user", "content": f"Say exactly this phrase out loud, nothing else: {req.text}"}
            ]
        )

        audio_data = response.choices[0].message.audio
        if not audio_data or not audio_data.data:
            raise HTTPException(status_code=500, detail="No audio generated")

        import base64
        audio_bytes = base64.b64decode(audio_data.data)

        return StreamingResponse(
            io.BytesIO(audio_bytes),
            media_type="audio/mpeg",
            headers={"Content-Disposition": "inline"}
        )

    except HTTPException:
        raise
    except Exception as e:
        print(f"TTS error: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate speech audio")


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
