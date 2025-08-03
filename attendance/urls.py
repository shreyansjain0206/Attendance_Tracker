# from django.urls import path
# from . import views
#
# urlpatterns = [
#     path('', views.index, name='index'),  # ✅ Call the view directly
#     path('login', views.login_view),
#     path('report', views.get_attendance),
#     path('attendance', views.submit_attendance),
#     path('admin-report', views.admin_report),
#
# ]
#
from django.urls import path, include #Lets you include other URLconfs, like router-generated URLs from DRF.
from rest_framework.routers import DefaultRouter #is a DRF utility that automatically generates RESTful routes (list, create, retrieve, update, delete) for ViewSets.
from .api_views import EmployeeViewSet, AttendanceViewSet, LoginView, ReportViewSet, AdminReportViewSet, \
    submit_attendance

router = DefaultRouter()#Creates a new router instance that will manage the routing of all your viewsets.


router.register(r'employees', EmployeeViewSet)
router.register(r'attendance', AttendanceViewSet, basename='attendance')
router.register(r'report', ReportViewSet, basename='report') # <-- This one!
router.register(r'admin-report', AdminReportViewSet, basename='admin-report')

urlpatterns = [
    path('', include(router.urls)),#Includes all router-generated routes at the base URL (e.g., /employees/, /attendance/, etc.)

    path('login', LoginView.as_view()),
    path('submit_attendance/', submit_attendance),
# ✅ Enables POST /api/login
]

#
# Maps the LoginView (class-based API view) to /login
#
# Enables POST /login to allow user login and return an authentication token.

# #Maps the EmployeeViewSet to the URL prefix /employees/
#
# DRF auto-generates endpoints like:
#
# GET /employees/ → List employees
#
# POST /employees/ → Create employee
#
# GET /employees/<pk>/ → Retrieve specific employee


#
# Registers AttendanceViewSet at /attendance/
#
# The basename is used internally by DRF for naming URL patterns.




