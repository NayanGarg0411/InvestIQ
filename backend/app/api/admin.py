from fastapi import APIRouter

router = APIRouter(prefix="/admin")

@router.get("/status")
def status():
    return {"status": "ok"}

@router.get("/models")
def models():
    return []

@router.get("/endpoints")
def endpoints():
    return []
