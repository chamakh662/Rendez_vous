
from django.db import models
from django.conf import settings


class Service(models.Model):

    company = models.ForeignKey(
        "accounts.Company",
        on_delete=models.CASCADE,
        related_name="services"
    )

    name = models.CharField(max_length=150)

    description = models.TextField(blank=True)

    price = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    duration = models.PositiveIntegerField(
        help_text="Durée en minutes"
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
