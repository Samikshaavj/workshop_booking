from django.urls import re_path

# NOTE: This module isn't wired into the project URLConf (project uses
# `include('django.contrib.auth.urls')`). Keeping it for reference/backwards
# compatibility, but updating for modern Django requires custom auth views.

urlpatterns = [
    re_path(r'^forgotpassword/$', lambda request: None, name="password_reset"),
    re_path(r'^password_reset/(?P<uidb64>[0-9A-Za-z]+)-(?P<token>.+)/$',
            lambda request, uidb64=None, token=None: None,
            name='password_reset_confirm'),
    re_path(r'^password_reset/mail_sent/$', lambda request: None,
            name='password_reset_done'),
    re_path(r'^password_reset/complete/$', lambda request: None,
            name='password_reset_complete'),
    re_path(r'^changepassword/$', lambda request: None,
            name='password_change'),
    re_path(r'^password_change/done/$', lambda request: None,
            name='password_change_done'),
]
