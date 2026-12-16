from fastapi import APIRouter, Depends, HTTPException, Query

from app.core.permissions import get_current_user_id
from app.services.gamification_service import get_leaderboard, get_profile
from app.services.weak_points_service import get_weak_points

router = APIRouter(prefix="/gamification", tags=["Gamification"])


@router.get("/me")
async def my_profile(user_id: str = Depends(get_current_user_id)):
    return await get_profile(user_id)


@router.get("/leaderboard")
async def leaderboard(
    period: str = Query("week", pattern="^(week|month|all)$"),
    user_id: str = Depends(get_current_user_id),
):
    try:
        return await get_leaderboard(period, user_id)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc


@router.get("/weak-points")
async def weak_points(user_id: str = Depends(get_current_user_id)):
    """Chapitres où l'élève se trompe le plus, avec les leçons à revoir."""
    return await get_weak_points(user_id)
