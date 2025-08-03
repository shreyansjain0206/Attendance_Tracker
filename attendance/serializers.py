from rest_framework import serializers
from .models import Employee, Attendance

class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee  #Tells the serializer which model to use (Employee)
        fields = ['id', 'emp_id', 'name', 'password', 'is_admin']
#It uses ModelSerializer, which auto-generates fields based on the model.



class AttendanceSerializer(serializers.ModelSerializer):
    emp_id = serializers.CharField(write_only=True)  # Client will send emp_id This field is only used when creating/updating data — won’t appear in the response.
    employee_emp_id = serializers.CharField(source='employee.emp_id', read_only=True)
    employee_name = serializers.CharField(source='employee.name', read_only=True)
#These are read-only fields to include employee.emp_id and employee.name in the response.

# source='employee.emp_id': This maps the employee ForeignKey to its emp_id.
    class Meta:
        model = Attendance
        fields = [
            'id', 'emp_id', 'employee_emp_id', 'employee_name',
            'date', 'login', 'break_time', 'resumed', 'logout', 'submitted'
        ]

    def validate_emp_id(self, value):
        try:
            employee = Employee.objects.get(emp_id=value)
        except Employee.DoesNotExist:
            raise serializers.ValidationError("Invalid emp_id: employee not found")
        return value

    def create(self, validated_data):
        emp_id = validated_data.pop('emp_id')
        employee = Employee.objects.get(emp_id=emp_id)
        return Attendance.objects.create(employee=employee, **validated_data)


# Custom create method for handling the emp_id (which isn’t a direct model field).
#
# Steps:
#
# Removes emp_id from the validated data.
#
# Looks up the corresponding Employee instance.
#
# Creates the attendance record, linking it to the employee.




class LoginSerializer(serializers.Serializer):
    emp_id = serializers.CharField()
    password = serializers.CharField()

#
# Basic serializer (not tied to a model) for the login request.
#
# Accepts two fields: emp_id and password