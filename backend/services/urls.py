
from django.urls import path

from .views import (
    manage_services,
    service_detail,
    public_services,
)

urlpatterns = [
    # Services visibles par les visiteurs
    path(
        "public/",
        public_services,
        name="public_services"
    ),

    # US7 - Consulter et ajouter des services
    path(
        "",
        manage_services,
        name="manage_services"
    ),

    # US7 - Modifier, consulter et supprimer un service
    path(
        "<int:service_id>/",
        service_detail,
        name="service_detail"
    ),
]
