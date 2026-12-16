from fastapi import APIRouter, Depends

from app.core.permissions import get_current_user_id
from app.schemas.subscription import SubscriptionStatusResponse
from app.services.subscription_service import get_subscription

router = APIRouter(prefix="/subscriptions", tags=["Subscriptions"])


@router.get("/me", response_model=SubscriptionStatusResponse)
async def my_subscription(user_id: str = Depends(get_current_user_id)):
    return await get_subscription(user_id)
