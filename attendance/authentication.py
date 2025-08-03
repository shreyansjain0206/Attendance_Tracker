# # attendance/authentication.py
#It checks if the request contains a valid token and then finds the corresponding Employee from your database.


from rest_framework.authentication import BaseAuthentication #Imports DRF's base class for writing custom authentication logic.
from rest_framework.exceptions import AuthenticationFailed  #Used to raise an error if authentication fails (e.g., invalid token).

from .models import Employee
#Imports the Employee model, where the auth_token is stored and matched.


class EmployeeTokenAuthentication(BaseAuthentication):
    def authenticate(self, request):
        auth_header = request.headers.get('Authorization') #Gets the Authorization header from the incoming HTTP request.
        print("Authorization header:", auth_header)

        if not auth_header or not auth_header.startswith('Token '):
            return None
#If the header is missing or doesn’t start with "Token " (case-sensitive), authentication is skipped.
        token = auth_header.split(' ')[1].strip() #Extracts the token from the header by splitting at the space.
        try:
            user = Employee.objects.get(auth_token=token) #Tries to fetch the Employee whose auth_token matches the given token.

        except Employee.DoesNotExist:
            raise AuthenticationFailed('Invalid token')

        return (user, None)

    # If
    # successful, returns
    # a
    # tuple:
    #
    # user: the
    # Employee
    # instance
    #
    # auth: (optional)
    # additional
    # authentication
    # context — in this
    # case, None
#Creates a custom authentication class by subclassing BaseAuthentication.

# DRF will use this class to check if a user is authenticated based on the token they provide in their request.


#
# The core method that DRF calls on every request needing authentication.
#
# It receives the request object and is expected to return either:
#
# A tuple: (user, auth) if authentication succeeds
#
# None if no authentication is attempted (e.g., no token present)
#
# Raise AuthenticationFailed if the token is invalid