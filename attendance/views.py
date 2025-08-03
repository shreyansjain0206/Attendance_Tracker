from django.shortcuts import render
# from django.http import JsonResponse
# from django.views.decorators.csrf import csrf_exempt
# from .models import Employee, Attendance
# import json
# from django.utils.dateparse import parse_date
#
# from datetime import date
#
# # Create your views here.
def index(request):
    return render(request,'index.html')

#
# @csrf_exempt
# def login_view(request):
#     if request.method == 'POST':
#         data = json.loads(request.body)
#         emp_id = data.get('empId')
#         password = data.get('password')  # Optional: add password logic
#
#         # Dummy password check or validate with DB
#         try:
#             emp = Employee.objects.get(emp_id=emp_id)
#             # Optional: Check password
#             return JsonResponse({
#                 'name': emp.name,
#                 'isAdmin': emp.is_admin
#             })
#         except Employee.DoesNotExist:
#             return JsonResponse({'error': 'Invalid ID'}, status=401)
#
#
# @csrf_exempt
# def submit_attendance(request):
#     if request.method == 'POST':
#         try:
#             data = json.loads(request.body)
#             emp_id = data.get('empId')
#             date_str = data.get('date')
#
#             # Ensure required fields
#             if not emp_id or not date_str:
#                 return JsonResponse({'error': 'Missing empId or date'}, status=400)
#
#             emp = Employee.objects.get(emp_id=emp_id)
#             att_date = parse_date(date_str)
#
#             att, created = Attendance.objects.get_or_create(employee=emp, date=att_date)
#             att.login = data.get('login') if data.get('login') != "N/A" else None
#             att.break_time = data.get('break') if data.get('break') != "N/A" else None
#             att.resumed = data.get('resumed') if data.get('resumed') != "N/A" else None
#             att.logout = data.get('logout') if data.get('logout') != "N/A" else None
#             att.submitted = True
#             att.save()
#
#             return JsonResponse({'status': 'success'})
#         except Employee.DoesNotExist:
#             return JsonResponse({'error': 'Employee not found'}, status=404)
#         except Exception as e:
#             return JsonResponse({'error': str(e)}, status=500)
#
#     return JsonResponse({'error': 'Method not allowed'}, status=405)
#
# def get_attendance(request):
#     if request.method == 'GET':
#         emp_id = request.GET.get('empId')
#         if not emp_id:
#             return JsonResponse({'error': 'Missing empId'}, status=400)
#
#         try:
#             employee = Employee.objects.get(emp_id=emp_id)
#         except Employee.DoesNotExist:
#             return JsonResponse({'error': 'Invalid empId'}, status=404)
#
#         data = Attendance.objects.filter(employee=employee).values()
#         return JsonResponse(list(data), safe=False)
#
#     return JsonResponse({'error': 'Method not allowed'}, status=405)
#
#
#
#
#
# @csrf_exempt
# def admin_report(request):
#     if request.method == 'GET':
#         emp_id = request.GET.get('empId')
#         try:
#             emp = Employee.objects.get(emp_id=emp_id)
#             if not emp.is_admin:
#                 return JsonResponse({'error': 'Not authorized'}, status=403)
#         except Employee.DoesNotExist:
#             return JsonResponse({'error': 'Invalid empId'}, status=404)
#
#         data = Attendance.objects.select_related('employee').values(
#             'employee__emp_id', 'employee__name',
#             'date', 'login', 'break_time', 'resumed', 'logout'
#         )
#         return JsonResponse(list(data), safe=False)
#     return JsonResponse({'error': 'Method not allowed'}, status=405)