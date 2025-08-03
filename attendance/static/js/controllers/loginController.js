// angular.module('attendanceApp')
//   .controller('loginController', function($scope, $location) {
//     const employees = {
//       'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//       'EMP002': { name: 'Steve Smith', password: 'pass456' },
//       'EMP003': { name: 'Rahul Kumar', password: 'pass789' },
//       'Admin001':{name: 'admin',password:'pass100'}
//     };

//     $scope.login = function () {
//       const empId = $scope.empId?.trim();
//       const password = $scope.password?.trim();

//       if (_.has(employees, empId) && employees[empId].password === password) {
//         localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: employees[empId].name }));
//         $location.path('/employee');
//       } else {
//         $scope.error = 'Invalid credentials';
//       }
//     };
//   });


// angular.module('attendanceApp')
//   .controller('loginController', function($scope, $location) {
//     const employees = {
//       'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//       'EMP002': { name: 'Steve Smith', password: 'pass456' },
//       'EMP003': { name: 'Rahul Kumar', password: 'pass789' },
//       'Admin001': { name: 'admin', password: 'pass100', isAdmin: true }
//     };

//     $scope.login = function () {
//       const empId = $scope.empId?.trim();
//       const password = $scope.password?.trim();

//       if (_.has(employees, empId) && employees[empId].password === password) {
//         const user = employees[empId];
//         localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: user.name }));

//         if (user.isAdmin) {
//           $location.path('/admin'); // Redirect admin to admin page
//         } else {
//           $location.path('/employee'); // Redirect employee to employee page
//         }
//       } else {
//         $scope.error = 'Invalid credentials';
//       }
//     };
//   });









// angular.module('attendanceApp')
//   .controller('loginController', function($scope, $location, loginService) {
//     $scope.login = function() {
//       const empId = $scope.empId?.trim();
//       const password = $scope.password?.trim();

//       loginService.login(empId, password)
//         .then(function(user) {
//           localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: user.name }));

//           if (user.isAdmin) {
//             $location.path('/admin');
//           } else {
//             $location.path('/employee');
//           }
//         })
//         .catch(function(err) {
//           $scope.error = err || 'Invalid credentials';
//         });
//     };
//   });









angular.module('attendanceApp')
  .controller('loginController', function($scope, $location, loginService) {
    $scope.login = function() {
      const empId = $scope.empId?.trim();
      const password = $scope.password?.trim();

      loginService.login(empId, password)
        .then(function(user) {
          if (_.isEmpty(user)) {
            $scope.error = 'User not found.';
            return;
          }

          // Pick only what we need (name, isAdmin if present)
          const userData = _.pick(user, 'name', 'isAdmin','token');
          userData.empId = empId;

          //Adds the employee ID to the userData object manually.

          localStorage.setItem('authToken', user.token);
          localStorage.setItem('currentEmployee', JSON.stringify(userData));


          if (user.isAdmin) {
            $location.path('/admin');
          } else {
            $location.path('/employee');
          }
        })
        .catch(function(err) {
          $scope.error = err || 'Invalid credentials';
        });
    };
  });
