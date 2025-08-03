// angular.module('attendanceApp')
//   .factory('attendanceService', function($http, $q, API_CONFIG) {
//   return {
//     submitAttendance: function(data) {
//       return $q(function(resolve, reject) {
//         $http.post(`${API_CONFIG.baseUrl}/submit`, data)
//           .then(function(response) {
//             resolve(response.data);
//           })
//           .catch(function(error) {
//             console.warn('API failed. Saving attendance to localStorage.', error);
//             try {
//               const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//               records.push(data);
//               localStorage.setItem('attendanceRecords', JSON.stringify(records));
//               resolve({ status: 'saved-locally' });
//             } catch (storageErr) {
//               reject('Failed to save attendance.');
//             }
//           });
//       });
//     }
//   };
// });
//http is used for api calling
//$q used for promise func in ansynchronous function in angular js



// angular.module('attendanceApp')
//   .factory('attendanceService', function($http, API_CONFIG) {
//     return {
//       submit: function(empId, date, data) {
//         return $http.post(`${API_CONFIG.baseUrl}/attendance`, {
//           empId: empId,
//           date: date,
//           attendance: data
//         });
//       }
//     };
//   });

//
// angular.module('attendanceApp')
//   .factory('attendanceService', function($http, $q, API_CONFIG) {
//     return {
//       submitAttendance: function(data) {
//         return $q(function(resolve, reject) {
//           $http.post(`${API_CONFIG.baseUrl}/submit/`, data)  // <-- use trailing slash
//             .then(function(response) {
//               resolve(response.data);
//             })
//             .catch(function(error) {
//               reject('Failed to submit attendance');
//             });
//         });
//       }
//     };
//   });



//
// angular.module('attendanceApp')
//   .factory('attendanceService', function($http, $q, API_CONFIG) {
//     return {
//       submitAttendance: function(data) {
//         return $q(function(resolve, reject) {
//           $http.post(`http://127.0.0.1:8000/api/attendance/`, data)
//             .then(function(response) {
//               resolve(response.data);  // ✅ Saved in DB
//             })
//             .catch(function(error) {
//               console.warn('API failed. Saving attendance to localStorage.', error);
//               try {
//                 const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//                 records.push(data);
//                 localStorage.setItem('attendanceRecords', JSON.stringify(records));
//                 resolve({ status: 'saved-locally' });  // ✅ Saved locally as fallback
//               } catch (storageErr) {
//                 reject('Failed to save attendance.');
//               }
//             });
//         });
//       }
//     };
//   });
//
// angular.module('attendanceApp')
//   .factory('attendanceService', function($http, $q, API_CONFIG) {
//     return {
//       submitAttendance: function(data) {
//         const token = localStorage.getItem('authToken');  // 🔑 Get token from localStorage
//         const headers = {
//           'Authorization': `Token ${token}`,               // 🔐 Add token here
//           'Content-Type': 'application/json'
//         };
//
//         return $q(function(resolve, reject) {
//           $http.post(`${API_CONFIG.baseUrl}/attendance/`, data, { headers })
//             .then(function(response) {
//               resolve(response.data);  // ✅ Saved in DB
//             })
//             .catch(function(error) {
//               console.warn('API failed. Saving attendance to localStorage.', error);
//               try {
//                 const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//                 records.push(data);
//                 localStorage.setItem('attendanceRecords', JSON.stringify(records));
//                 resolve({ status: 'saved-locally' });  // ✅ Fallback
//               } catch (storageErr) {
//                 reject('Failed to save attendance.');
//               }
//             });
//         });
//       }
//     };
//   });











angular.module('attendanceApp')
  .factory('attendanceService', function($http, $q, API_CONFIG) {
    return {
      submitAttendance: function(data) {
        const token = localStorage.getItem('authToken');  // 🔑 Get token from localStorage
        const headers = {
          'Authorization': `Token ${token}`,              // 🔐 Auth header
          'Content-Type': 'application/json'
        };

        return $q(function(resolve, reject) {
          $http.post(`${API_CONFIG.baseUrl}/submit_attendance/`, data, { headers })  // ✅ Custom endpoint
            .then(function(response) {
              resolve(response.data);
            })
            .catch(function(error) {
              console.warn('API failed. Saving attendance to localStorage.', error);
              try {
                const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
                records.push(data);
                localStorage.setItem('attendanceRecords', JSON.stringify(records));
                resolve({ status: 'saved-locally' });
              } catch (storageErr) {
                reject('Failed to save attendance.');
              }
            });
        });
      }
    };
  });
