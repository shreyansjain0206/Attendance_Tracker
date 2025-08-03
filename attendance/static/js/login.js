// const employees = {
//   'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//   'EMP002': { name: 'Steve Smith', password: 'pass456' },
//   'EMP003': { name: 'Rahul Kumar', password: 'pass789' }
// };

// $('#loginForm').submit(function(e) {
//   e.preventDefault();//Prevents the default form submission, which would normally reload the page.
//   const empId = $('#empId').val().trim();//read the value from input space
//   const password = $('#password').val().trim();

//   if (employees[empId] && employees[empId].password === password) {
//     localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: employees[empId].name }));//store the value in browser local storage, by onverting into sting 
//     window.location.href = 'employee.html';//redicrects user too employee.html after successfull login
//   } else {
//     $('#loginError').show();//error show with id login error
//   }
// });


// const employees = {
//   'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//   'EMP002': { name: 'Steve Smith', password: 'pass456' },
//   'EMP003': { name: 'Rahul Kumar', password: 'pass789' }
// };

// $('#loginForm').submit(function(e) {// Attaches a function to the submit event of the form with ID loginForm.
//   e.preventDefault();//Prevents the default form submission behavior (i.e., prevents the page from reloading).

//   const empId = $('#empId').val().trim();
//   const password = $('#password').val().trim();

//   if (_.has(employees, empId) && employees[empId].password === password) {//The entered employee ID exists in the employees object._has is an underscore js  to check key exist in object.entered password matches the store password for each employee
//     localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: employees[empId].name }));
//     window.location.href = 'employee.html';
//   } else {
//     $('#loginError').show();
//   }
// });





// const employees = {
//   'EMP001': { name: 'Shreyans Jain', password: 'pass123' },
//   'EMP002': { name: 'Steve Smith', password: 'pass456' },
//   'EMP003': { name: 'Rahul Kumar', password: 'pass789' }
// };

// angular.module('loginApp', [])
//   .controller('LoginController', function ($scope) {
//     $(document).ready(function () {
//       $('#loginForm').submit(function (e) {
//         e.preventDefault();

//         const empId = $scope.empId?.trim();
//         const password = $scope.password?.trim();

//         if (_.has(employees, empId) && employees[empId].password === password) {
//           localStorage.setItem('currentEmployee', JSON.stringify({ empId, name: employees[empId].name }));
//           window.location.href = 'employee.html';
//         } else {
//           $('#loginError').show();
//         }
//         // Apply changes if error shown
//         $scope.$apply();
//       });
//     });
//   });
