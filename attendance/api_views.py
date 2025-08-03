import uuid
from datetime import datetime

from rest_framework import viewsets, status #used for creating viewsets and http status codes using status
from rest_framework.decorators import api_view, authentication_classes, permission_classes #Decorators for function-based views to set allowed HTTP methods, authentication, and permissions.
from rest_framework.views import APIView #A base class for class-based views
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated #DRF permissions. AllowAny lets anyone access the view, IsAuthenticated restricts it to authenticated users.
from django.shortcuts import get_object_or_404
#to get object raise error 404
from .authentication import EmployeeTokenAuthentication
from .models import Employee, Attendance
from .serializers import EmployeeSerializer, AttendanceSerializer, LoginSerializer
#Imports your custom authentication, models, and serializers.

# ✅ ViewSet for Employee
class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
#Full CRUD API for Employee using EmployeeSerializer.


# ✅ ViewSet for Attendance
class AttendanceViewSet(viewsets.ModelViewSet):
    queryset = Attendance.objects.select_related('employee').all()
    serializer_class = AttendanceSerializer
    authentication_classes = [EmployeeTokenAuthentication]
    permission_classes = [IsAuthenticated]

#     #CRUD for Attendance with:
#
# Optimized DB query using select_related('employee').
#
# Token authentication.
#
# Only authenticated users allowed.



# ✅ DRF-compatible Login API view
# class LoginView(APIView):
#     permission_classes = [AllowAny]  # No auth needed to login
#
#     def post(self, request):
#         emp_id = request.data.get('empId')
#         password = request.data.get('password')
#
#         if not emp_id:
#             return Response({'error': 'empId is required'}, status=status.HTTP_400_BAD_REQUEST)
#
#         try:
#             emp = Employee.objects.get(emp_id=emp_id)
#             # ⚠️ Add proper password check here if needed
#             return Response({
#                 'name': emp.name,
#                 'isAdmin': emp.is_admin,
#                 'empId': emp.emp_id
#             })
#         except Employee.DoesNotExist:
#             return Response({'error': 'Invalid ID'}, status=status.HTTP_401_UNAUTHORIZED)

#
#
class LoginView(APIView):
    permission_classes = [AllowAny]  # No auth needed to login Anyone can access login page

    def post(self, request):
        emp_id = request.data.get('empId')
        password = request.data.get('password')

        if not emp_id:
            return Response({'error': 'empId is required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            emp = Employee.objects.get(emp_id=emp_id) #getting emp id

            # ✅ Add password check if needed:
            if emp.password != password:
                return Response({'error': 'Invalid password'}, status=status.HTTP_401_UNAUTHORIZED)

            # ✅ Generate and store token
            emp.auth_token = str(uuid.uuid4())
            emp.save()

            return Response({
                'token': emp.auth_token,   # 🔑 Token returned here
                'name': emp.name,
                'isAdmin': emp.is_admin,
                'empId': emp.emp_id
            }, status=status.HTTP_200_OK) #retuns emp details with token

        except Employee.DoesNotExist:
            return Response({'error': 'Invalid ID'}, status=status.HTTP_401_UNAUTHORIZED)
#handles case where there is no employee
class ReportViewSet(viewsets.ViewSet):
    def list(self, request):
        emp_id = request.GET.get('empId') #Custom viewset to return emp attendance list using query parameter
        if not emp_id:
            return Response({'error': 'empId is required as query parameter'}, status=status.HTTP_400_BAD_REQUEST)
#returns  error if empid not found
        try:
            employee = Employee.objects.get(emp_id=emp_id)
        except Employee.DoesNotExist:
            return Response({'error': 'Employee not found'}, status=status.HTTP_404_NOT_FOUND)
#return error if employee is not found
        attendances = Attendance.objects.filter(employee=employee).order_by('-date')
        serializer = AttendanceSerializer(attendances, many=True)
        return Response(serializer.data)
#Fetches all attendance records for that employee, serializes them, and sends them as JSON.

class AdminReportViewSet(viewsets.ViewSet):

    def list(self, request):
        attendances = Attendance.objects.select_related('employee').all()
        serializer = AttendanceSerializer(attendances, many=True)
        return Response(serializer.data)

#Returns all attendance records with employee info. For admin views.


#POST-only endpoint, secured with token auth and user must be logged in.

# @api_view(['POST'])
# @authentication_classes([EmployeeTokenAuthentication])
# @permission_classes([IsAuthenticated])
# def submit_attendance(request):
#     employee = request.user  # This is the authenticated Employee instance
#     data = request.data
#
#     Attendance.objects.create(
#         employee=employee,
#         date=data.get('date', datetime.today().date()),
#         status=data.get('status')
#     )
#
# #Creates a new attendance entry. If date is not given, uses today’s date.
#
#     return Response({'message': 'Attendance recorded successfully'})
#









#
# @api_view(['POST']) #This decorator tells Django REST Framework (DRF) that this view function will accept only POST requests.
# @authentication_classes([EmployeeTokenAuthentication])#This sets the authentication method to a custom class named EmployeeTokenAuthentication. Only requests with valid tokens (usually in the header) from authenticated employees will be allowed.
# @permission_classes([IsAuthenticated])#Ensures that only authenticated users (employees who logged in and have a valid token) can access this view.
# def submit_attendance(request):
#     employee = request.user#Retrieves the currently authenticated employee (based on the token).The user is automatically set by Django once authentication succeeds.
#     data = request.data#Gets the POSTed data from the request (i.e., whatever the frontend sent in the body of the request, like login/break/logout times).
#     today = data.get('date', datetime.today().date())#Checks if the frontend sent a 'date' field in the data.If yes, it uses that; if not, it defaults to today's date.datetime.today().date() returns the current date without time.
#
#
#
#
#
#
#
#     attendance, created = Attendance.objects.get_or_create(employee=employee, date=today)
# #It looks for an existing attendance record for the employee for that date. If not found, it creates a new one. attendance will be the object and created is a boolean (True if a new record was created).
#
#
#
# #If login time is provided, store it in the login field.
#
#     if 'login' in data:
#         attendance.login = data['login']
#     if 'break_time' in data:
#         attendance.break_time = data['break_time']
#     if 'resumed' in data:
#         attendance.resumed = data['resumed']
#     if 'logout' in data:
#         attendance.logout = data['logout']
#     if 'submitted' in data:
#         attendance.submitted = data['submitted']      #If submitted flag is sent (usually a 1 or True when logout is pressed), update that field.
#
#
#     attendance.save()
#     return Response({'message': 'Attendance updated successfully'})















@api_view(['POST'])
@authentication_classes([EmployeeTokenAuthentication])
@permission_classes([IsAuthenticated])
def submit_attendance(request):
    employee = request.user
    data = request.data
    today = data.get('date', datetime.today().date())

    attendance, created = Attendance.objects.get_or_create(employee=employee, date=today)

    # If login time is provided
    if 'login' in data:
        attendance.login = data['login']

    # Allow break_time and resumed only if logout has NOT already been set
    if attendance.logout is None:
        if 'break_time' in data:
            attendance.break_time = data['break_time']
        if 'resumed' in data:
            attendance.resumed = data['resumed']
    else:
        # Optional: Send a message to frontend that break/resume were ignored
        print("Break/Resume not allowed after logout")

    # Allow logout anytime
    if 'logout' in data:
        attendance.logout = data['logout']

    # Set submitted flag (typically after logout)
    if 'submitted' in data:
        attendance.submitted = data['submitted']

    attendance.save()
    return Response({'message': 'Attendance updated successfully'})