angular.module('attendanceApp')
  .factory('reportService', function($http, $q, API_CONFIG) {
    return {
      getAttendanceForCurrentUser: function(empId) {
        return $q(function(resolve, reject) {
          // Try API first
          $http.get(`${API_CONFIG.baseUrl}/report?empId=${empId}`)
            .then(function(response) {
              resolve(response.data);
            })
            .catch(function(error) {
              console.warn('API failed. Using localStorage.', error);

              try {
                const all = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
                const filtered = all.filter(r => r.empId === empId);//Filters the full set of attendance records to return only those matching the given employee ID.
                resolve(filtered);
              } catch (err) {
                reject('Unable to load attendance data');
              }
            });
        });
      }
    };
  });
