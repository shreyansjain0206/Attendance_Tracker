angular.module('attendanceApp')
  .factory('employeeService', function () {
    return {
      getCurrentEmployee: function () {
        try {
          return JSON.parse(localStorage.getItem('currentEmployee')) || {};
        } catch (err) {
          console.error("Failed to load current employee");
          return {};
        }
      }
    };
  });
