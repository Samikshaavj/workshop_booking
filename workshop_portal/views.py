import os

# Django Imports
from django.shortcuts import redirect
from django.urls import reverse
from django.conf import settings
from django.http import HttpResponse, Http404

# Local Imports
from cms.models import Page


def index(request):
    page = Page.objects.filter(title=settings.HOME_PAGE_TITLE)
    if page.exists():
        redirect_url = reverse("cms:home", args=[page.first().permalink])
    else:
        redirect_url = reverse("workshop_app:index")
    return redirect(redirect_url)


def frontend_app(request):
    """
    Serve the built React app (Vite output) from Django.
    """
    index_path = os.path.join(
        settings.BASE_DIR, 'workshop_app', 'static', 'frontend', 'index.html'
    )
    if not os.path.exists(index_path):
        raise Http404("Frontend build not found. Run `npm run build` in frontend/.")
    with open(index_path, 'r', encoding='utf-8') as f:
        return HttpResponse(f.read())
