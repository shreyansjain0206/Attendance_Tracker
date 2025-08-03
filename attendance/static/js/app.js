// angular.module('attendanceApp', ['ngRoute'])//ngRoute module to set up Single Page Application (SPA) navigation — so different views load dynamically without reloading the whole page.
//   .config(function($routeProvider) {
//     $routeProvider
//       .when('/login', {
//         templateUrl: 'views/login.html',
//         controller: 'loginController'
//       })
//       .when('/employee', {
//         templateUrl: 'views/employee.html',
//         controller: 'employeeController'
//       })
//       .when('/report', {
//         templateUrl: 'views/report.html',
//         controller: 'reportController'
//       })
//       .when('/admin', {
//         templateUrl: 'views/admin.html',
//         controller: 'adminController'
//       })
//
//       .otherwise({
//         redirectTo: '/login'
//       });
//   })
// .run(function($rootScope, $location) {
//   $rootScope.$on('$routeChangeStart', function(event, next, current) {
//     const currentUser = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//     const isLoggedIn = !!currentUser.empId;
//     const isAdmin = currentUser.isAdmin === true;
//
//     // Block unauthorized access to /admin
//     if (next.originalPath === '/admin') {
//       if (!isLoggedIn || !isAdmin) {
//         event.preventDefault();
//         $location.path('/login');
//       }
//     }
//
//     // Block unauthorized access to /employee
//     if (next.originalPath === '/employee') {
//       if (!isLoggedIn || isAdmin) {
//         event.preventDefault();
//         $location.path('/login');
//       }
//     }
//   });
// });
//











angular.module('attendanceApp', ['ngRoute'])
  .config(function($routeProvider) {
    $routeProvider
      .when('/login', {
        templateUrl: '/static/views/login.html',
        controller: 'loginController'
      })
      .when('/employee', {
        templateUrl: '/static/views/employee.html',
        controller: 'employeeController'
      })
      .when('/report', {
        templateUrl: '/static/views/report.html',
        controller: 'reportController'
      })
      .when('/admin', {
        templateUrl: '/static/views/admin.html',
        controller: 'adminController'
      })
      .otherwise({
        redirectTo: '/login'
      });
  })
  .run(function($rootScope, $location) {
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
      const currentUser = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
      const isLoggedIn = !!currentUser.empId;
      const isAdmin = currentUser.isAdmin === true;

      if (next.originalPath === '/admin' && (!isLoggedIn || !isAdmin)) {
        event.preventDefault();
        $location.path('/login');
      }

      if (next.originalPath === '/employee' && (!isLoggedIn || isAdmin)) {
        event.preventDefault();
        $location.path('/login');
      }
    });
  });
