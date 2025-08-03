// angular.module('attendanceApp')
//   .factory('loginService', function($http, $q, API_CONFIG) {
//
//     const localUsers = {
//       'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//       'EMP002': { name: 'Steve Smith', password: 'pass456' },
//       'EMP003': { name: 'Rahul Kumar', password: 'pass789' },
//       'EMP004':{name:'Rohit Sharma',password:'pass450'},
//       'EMP005':{name:'Joe Root',password:'pass660'},
//       'Admin001': { name: 'admin', password: 'pass100', isAdmin: true }
//     };
//
//     return {
//       login: function(empId, password) {
//         return $q(function(resolve, reject) {
//           // Try API
//           $http.post(`${API_CONFIG.baseUrl}/login`, { empId, password })
//             .then(function(response) {
//               resolve(response.data); // API response
//             })
//             .catch(function(error) {
//               console.warn('API call failed, falling back to localStorage:', error);
//
//               // Fallback to local hardcoded data
//               const user = localUsers[empId];
//               if (user && user.password === password) {
//                 resolve(user); // resolve with local user
//               } else {
//                 reject('Invalid credentials (fallback)');
//               }
//             });
//         });
//       }
//     };
//   });



//
// angular.module('attendanceApp')
//   .factory('loginService', function($http, $q, API_CONFIG) {
//     return {
//       login: function(empId, password) {
//         return $http.post(`${API_CONFIG.baseUrl}/login`, {emp_id: empId, password })
//           .then(res => res.data)
//           .catch(() => $q.reject('Invalid credentials'));
//       }
//     };
//   });










angular.module('attendanceApp')
  .factory('loginService', function($http, $q, API_CONFIG) {
    return {
      login: function(empId, password) {
        return $http.post(`${API_CONFIG.baseUrl}/login`, {
            empId: empId,  // 🟢 match backend
            password: password
        })
        .then(res => res.data)
        .catch(() => $q.reject('Invalid credentials'));
      }
    };
  });
