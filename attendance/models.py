import uuid     #to generate Universally Unique Identifiers (UUIDs)

from django.db import models


# Create your models here.

class Employee(models.Model):
    emp_id = models.CharField(max_length=20, unique=True) #A CharField that stores the employee's ID.  , max_length restricts t0 x characters #unique =true means no two ids should be same
    name = models.CharField(max_length=100)
    password = models.CharField(max_length=100,default="default123")#Has a default value of "default123" if not provided.
    is_admin = models.BooleanField(default=False)#A booleanField to determine admin is or not 1 for admin 0 not admin default false means regular employee
    auth_token = models.CharField(max_length=100, blank=True, null=True, unique=True)
    # blank true means it can have blank values and null true means it can have null values
    def generate_token(self):  #this method generates token using uuid4() and saves it to db
        self.auth_token = str(uuid.uuid4())
        self.save()

    @property
    def is_authenticated(self): #this  makes every emp authenticated when checked
        return True

    def __str__(self):
        return f"{self.emp_id} - {self.name}" #it represent the object of table in string form

class Attendance(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE) #if emp is deleted then attendance will also be deleted coz they are linked through foreign key to prevent delete we can use model.protect
    date = models.DateField()
    login = models.TimeField(null=True, blank=True)
    break_time = models.TimeField(null=True, blank=True)
    resumed = models.TimeField(null=True, blank=True)
    logout = models.TimeField(null=True, blank=True)
    submitted = models.BooleanField(default=False)
    #Marks whether the attendance record has been submitted/confirmed.

    class Meta:
        unique_together = ('employee', 'date')
#Ensures that there can only be one attendance record per employee per date.
    def __str__(self):
        return f"{self.employee.emp_id} - {self.date}"

