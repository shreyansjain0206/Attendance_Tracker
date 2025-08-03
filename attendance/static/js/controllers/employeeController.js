// // angular.module('attendanceApp')
// //   .controller('employeeController', function($scope) {
// //     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//
// //     $scope.empId = emp.empId;
// //     $scope.empName = emp.name;
// //     $scope.date = moment().format('YYYY-MM-DD');
//
// //     $scope.markLogin = function () {
// //       $scope.loginTime = moment().format('HH:mm');
// //     };
//
// //     $scope.markLogout = function () {
// //       $scope.logoutTime = moment().format('HH:mm');
// //     };
//
// //     $scope.submit = function () {
// //       const attendance = JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
// //       attendance.push({
// //         empId: $scope.empId,
// //         name: $scope.empName,
// //         date: $scope.date,
// //         login: $scope.loginTime,
// //         logout: $scope.logoutTime
// //       });
// //       localStorage.setItem('attendanceRecords', JSON.stringify(attendance));
// //       $scope.message = 'Attendance submitted!';
// //     };
// //   });
//
//
//
// // angular.module('attendanceApp')
// //   .controller('employeeController', function ($scope) {
// //     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//
// //     // Set initial data from localStorage
// //     $scope.empId = emp.empId || '';
// //     $scope.empName = emp.name || '';
// //     $scope.date = moment().format('YYYY-MM-DD'); // formatted string for <input type="date">
// //     $scope.loginTime = '';
// //     $scope.logoutTime = '';
// //     $scope.successMessage = '';
//
// //     $scope.markLogin = function () {
// //       $scope.loginTime = moment().format('HH:mm'); // e.g., "09:23"
// //     };
//
// //     $scope.markLogout = function () {
// //       $scope.logoutTime = moment().format('HH:mm');
// //     };
//
// //     $scope.submitAttendance = function () {
// //       if (!$scope.loginTime || !$scope.logoutTime) {
// //         $scope.successMessage = "Please mark both login and logout times.";
// //         return;
// //       }
//
// //       const attendance = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//
// //       attendance.push({
// //         empId: $scope.empId,
// //         name: $scope.empName,
// //         date: $scope.date,
// //         login: $scope.loginTime,
// //         logout: $scope.logoutTime
// //       });
//
// //       localStorage.setItem('attendanceRecords', JSON.stringify(attendance));
// //       $scope.successMessage = "Attendance submitted successfully!";
// //     };
// //   });
//
//
//
//
//
//
//
// // angular.module('attendanceApp')
// //   .controller('employeeController', function ($scope, attendanceService) {
// //     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//
// //     // Set initial data
// //     $scope.empId = emp.empId || '';
// //     $scope.empName = emp.name || '';
// //     $scope.date = moment().format('YYYY-MM-DD');
// //     $scope.loginTime = '';
// //     $scope.logoutTime = '';
// //     $scope.successMessage = '';
//
// //     $scope.markLogin = function () {
// //       $scope.loginTime = moment().format('HH:mm');
// //     };
//
//
// //     $scope.markLogout = function () {
// //       $scope.logoutTime = moment().format('HH:mm');
// //     };
//
// //     $scope.submitAttendance = function () {
// //       if (!$scope.loginTime || !$scope.logoutTime) {
// //         $scope.successMessage = "Please mark both login and logout times.";
// //         return;
// //       }
//
// //       const attendanceData = {
// //         empId: $scope.empId,
// //         name: $scope.empName,
// //         date: $scope.date,
// //         login: $scope.loginTime,
// //         logout: $scope.logoutTime
// //       };
//
// //       attendanceService.submitAttendance(attendanceData)
// //         .then(function (response) {
// //           $scope.successMessage = "Attendance submitted successfully!";
// //         })
// //         .catch(function (error) {
// //           $scope.successMessage = error || "Error submitting attendance.";
// //         });
// //     };
// //   });
//
//
//
//
//
//
// // angular.module('attendanceApp')
// //   .controller('employeeController', function ($scope, attendanceService) {
// //     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//
// //     // Initial values
// //     $scope.empId = emp.empId || '';
// //     $scope.empName = emp.name || '';
// //     $scope.date = moment().format('YYYY-MM-DD');
// //     $scope.loginTime = '';
// //     $scope.logoutTime = '';
// //     $scope.breakTime = '';
// //     $scope.resumedTime = '';
// //     $scope.successMessage = '';
//
// //     $scope.markLogin = function () {
// //       $scope.loginTime = moment().format('HH:mm');
// //     };
//
// //     $scope.markBreak = function () {
// //       $scope.breakTime = moment().format('HH:mm');
// //     };
//
// //     $scope.markResumed = function () {
// //       $scope.resumedTime = moment().format('HH:mm');
// //     };
//
// //     $scope.markLogout = function () {
// //       $scope.logoutTime = moment().format('HH:mm');
// //     };
//
// //     $scope.submitAttendance = function () {
// //       if (!$scope.loginTime || !$scope.logoutTime) {
// //         $scope.successMessage = "Please mark both login and logout times.";
// //         return;
// //       }
//
// //       const attendanceData = {
// //         empId: $scope.empId,
// //         name: $scope.empName,
// //         date: $scope.date,
// //         login: $scope.loginTime,
// //         break: $scope.breakTime || 'N/A',
// //         resumed: $scope.resumedTime || 'N/A',
// //         logout: $scope.logoutTime
// //       };
//
// //       attendanceService.submitAttendance(attendanceData)
// //         .then(function (response) {
// //           $scope.successMessage = "Attendance submitted successfully!";
// //         })
// //         .catch(function (error) {
// //           $scope.successMessage = error || "Error submitting attendance.";
// //         });
// //     };
// //   });
//
//
//
//
//
//
//
//
// angular.module('attendanceApp')
//   .controller('employeeController', function ($scope, attendanceService) {
//     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//     const today = moment().format('YYYY-MM-DD');
//     const attendanceKey = `attendance_${emp.empId}_${today}`;
//     let storedAttendance = JSON.parse(localStorage.getItem(attendanceKey) || '{}');
//
//     // Initial values
//     $scope.empId = emp.empId || '';
//     $scope.empName = emp.name || '';
//     $scope.date = today;
//     $scope.loginTime = storedAttendance.login || '';
//     $scope.breakTime = storedAttendance.break || '';
//     $scope.resumedTime = storedAttendance.resumed || '';
//     $scope.logoutTime = storedAttendance.logout || '';
//     $scope.attendanceSubmitted = storedAttendance.submitted || false;
//     $scope.successMessage = $scope.attendanceSubmitted ? "Attendance already submitted!" : '';
//
//     function updateLocalStorage() {
//       const data = {
//         login: $scope.loginTime,
//         break: $scope.breakTime,
//         resumed: $scope.resumedTime,
//         logout: $scope.logoutTime,
//         submitted: $scope.attendanceSubmitted
//       };
//       localStorage.setItem(attendanceKey, JSON.stringify(data));
//     }
//
//     $scope.markLogin = function () {
//       if (!$scope.loginTime) {
//         $scope.loginTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//       }
//     };
//
//     $scope.markBreak = function () {
//       if (!$scope.breakTime) {
//         $scope.breakTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//       }
//     };
//
//     $scope.markResumed = function () {
//       if (!$scope.resumedTime) {
//         $scope.resumedTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//       }
//     };
//
//     // $scope.markLogout = function () {
//     //   if (!$scope.logoutTime) {
//     //     $scope.logoutTime = moment().format('HH:mm');
//     //     updateLocalStorage();
//     //   }
//     // };
//     $scope.markLogout = function () {
//       if (!$scope.loginTime) {
//         $scope.successMessage = "Please mark login first before logout.";
//         return;
//       }
//
//       if (!$scope.logoutTime) {
//         $scope.logoutTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//         $scope.successMessage = ''; // clear any previous warning
//       }
//     };
//
//     $scope.submitAttendance = function () {
//       if ($scope.attendanceSubmitted) {
//         return;
//       }
//
//       if (!$scope.loginTime || !$scope.logoutTime) {
//         $scope.successMessage = "Please mark both login and logout times.";
//         return;
//       }
//
//       // const attendanceData = {
//       //   empId: $scope.empId,
//       //   name: $scope.empName,
//       //   date: $scope.date,
//       //   login: $scope.loginTime,
//       //   break: $scope.breakTime || 'N/A',
//       //   resumed: $scope.resumedTime || 'N/A',
//       //   logout: $scope.logoutTime
//       // };
//       const attendanceData = {
//         emp_id: $scope.empId,
//         date: $scope.date,
//         login: $scope.loginTime,
//         break_time: $scope.breakTime || null,
//         resumed: $scope.resumedTime || null,
//         logout: $scope.logoutTime ,
//         submitted: true
//       };
//
//
//       attendanceService.submitAttendance(attendanceData)
//         .then(function (response) {
//           $scope.attendanceSubmitted = true;
//           $scope.successMessage = "Attendance submitted successfully!";
//           updateLocalStorage();
//         })
//         .catch(function (error) {
//           $scope.successMessage = error || "Error submitting attendance.";
//         });
//     };
//   });





//
// angular.module('attendanceApp')
//   .controller('employeeController', function ($scope, attendanceService) {
//     const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//     const today = moment().format('YYYY-MM-DD');
//     const attendanceKey = `attendance_${emp.empId}_${today}`;
//     let storedAttendance = JSON.parse(localStorage.getItem(attendanceKey) || '{}');
//
//     $scope.empId = emp.empId || '';
//     $scope.empName = emp.name || '';
//     $scope.date = today;
//     $scope.loginTime = storedAttendance.login || '';
//     $scope.breakTime = storedAttendance.break || '';
//     $scope.resumedTime = storedAttendance.resumed || '';
//     $scope.logoutTime = storedAttendance.logout || '';
//     $scope.attendanceSubmitted = storedAttendance.submitted || false;
//     $scope.successMessage = $scope.attendanceSubmitted ? "Attendance already submitted!" : '';
//
//     function updateLocalStorage() {
//       const data = {
//         login: $scope.loginTime,
//         break: $scope.breakTime,
//         resumed: $scope.resumedTime,
//         logout: $scope.logoutTime,
//         submitted: $scope.attendanceSubmitted
//       };
//       localStorage.setItem(attendanceKey, JSON.stringify(data));
//     }
//
//     function postAttendanceUpdate(payload) {
//       attendanceService.submitAttendance(payload)
//         .then(function (response) {
//           updateLocalStorage();
//         })
//         .catch(function (error) {
//           console.error("Attendance update failed:", error);
//         });
//     }
//
//     $scope.markLogin = function () {
//       if (!$scope.loginTime) {
//         $scope.loginTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//         postAttendanceUpdate({
//           emp_id: $scope.empId,
//           date: $scope.date,
//           login: $scope.loginTime
//         });
//       }
//     };
//
//     $scope.markBreak = function () {
//       if (!$scope.breakTime) {
//         $scope.breakTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//         postAttendanceUpdate({
//           emp_id: $scope.empId,
//           date: $scope.date,
//           break_time: $scope.breakTime
//         });
//       }
//     };
//
//     $scope.markResumed = function () {
//       if (!$scope.resumedTime) {
//         $scope.resumedTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//         postAttendanceUpdate({
//           emp_id: $scope.empId,
//           date: $scope.date,
//           resumed: $scope.resumedTime
//         });
//       }
//     };
//
//     $scope.markLogout = function () {
//       if (!$scope.loginTime) {
//         $scope.successMessage = "Please mark login first before logout.";
//         return;
//       }
//
//       if (!$scope.logoutTime) {
//         $scope.logoutTime = moment().format('HH:mm:ss');
//         updateLocalStorage();
//         postAttendanceUpdate({
//           emp_id: $scope.empId,
//           date: $scope.date,
//           logout: $scope.logoutTime,
//           submitted: true // ✅ Final submission
//         });
//         $scope.attendanceSubmitted = true;
//         $scope.successMessage = "Attendance submitted successfully!";
//       }
//     };
//   });








angular.module('attendanceApp')
  .controller('employeeController', function ($scope, attendanceService) {
    const emp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
    const today = moment().format('YYYY-MM-DD');
    const attendanceKey = `attendance_${emp.empId}_${today}`;
    let storedAttendance = JSON.parse(localStorage.getItem(attendanceKey) || '{}');

    $scope.empId = emp.empId || '';
    $scope.empName = emp.name || '';
    $scope.date = today;
    $scope.loginTime = storedAttendance.login || '';
    $scope.breakTime = storedAttendance.break || '';
    $scope.resumedTime = storedAttendance.resumed || '';
    $scope.logoutTime = storedAttendance.logout || '';
    $scope.attendanceSubmitted = storedAttendance.submitted || false;
    $scope.successMessage = $scope.attendanceSubmitted ? "Attendance already submitted!" : '';

    // Button state control
    $scope.isBreakDisabled = !!$scope.logoutTime;
    $scope.isResumeDisabled = !!$scope.logoutTime;

    function updateLocalStorage() {
      const data = {
        login: $scope.loginTime,
        break: $scope.breakTime,
        resumed: $scope.resumedTime,
        logout: $scope.logoutTime,
        submitted: $scope.attendanceSubmitted
      };
      localStorage.setItem(attendanceKey, JSON.stringify(data));
    }

    function postAttendanceUpdate(payload) {
      attendanceService.submitAttendance(payload)
        .then(function (response) {
          updateLocalStorage();
        })
        .catch(function (error) {
          console.error("Attendance update failed:", error);
        });
    }

    $scope.markLogin = function () {
      if (!$scope.loginTime) {
        $scope.loginTime = moment().format('HH:mm:ss');
        updateLocalStorage();
        postAttendanceUpdate({
          emp_id: $scope.empId,
          date: $scope.date,
          login: $scope.loginTime
        });
      }
    };

    $scope.markBreak = function () {
      if (!$scope.breakTime && !$scope.logoutTime) {
        $scope.breakTime = moment().format('HH:mm:ss');
        updateLocalStorage();
        postAttendanceUpdate({
          emp_id: $scope.empId,
          date: $scope.date,
          break_time: $scope.breakTime
        });
      }
    };

    $scope.markResumed = function () {
      if (!$scope.resumedTime && !$scope.logoutTime) {
        $scope.resumedTime = moment().format('HH:mm:ss');
        updateLocalStorage();
        postAttendanceUpdate({
          emp_id: $scope.empId,
          date: $scope.date,
          resumed: $scope.resumedTime
        });
      }
    };

    $scope.markLogout = function () {
      if (!$scope.loginTime) {
        $scope.successMessage = "Please mark login first before logout.";
        return;
      }

      if (!$scope.logoutTime) {
        $scope.logoutTime = moment().format('HH:mm:ss');
        $scope.attendanceSubmitted = true;
        $scope.successMessage = "Attendance submitted successfully!";

        // Disable break and resume after logout
        $scope.isBreakDisabled = true;
        $scope.isResumeDisabled = true;

        updateLocalStorage();
        postAttendanceUpdate({
          emp_id: $scope.empId,
          date: $scope.date,
          logout: $scope.logoutTime,
          submitted: true
        });
      }
    };
  });


