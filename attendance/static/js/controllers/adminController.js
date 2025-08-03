
// angular.module('attendanceApp')
//   .controller('adminController', function ($scope) {
//     console.log("admin called")
//     $scope.records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//   });


// angular.module('attendanceApp')
//   .controller('adminController', function ($scope, $timeout) {
//     console.log("admin called");

//     const rawData = JSON.parse(localStorage.getItem('attendanceRecords')) || [];

//     const data = rawData.map(r => ({
//       'Emp ID': r.empId,
//       'Name': r.name,
//       'Date': r.date,
//       'Login Time': r.login,
//       'Logout Time': r.logout,
//       'Break Time': r.break || '',
//       'Resumed Time': r.resumed || ''
//     }));

//     $timeout(function () {
//       const container = document.getElementById('attendanceGrid');
//       new Handsontable(container, {
//         data: data,
//         colHeaders: true,
//         rowHeaders: true,
//         licenseKey: 'non-commercial-and-evaluation', // required for free use
//         stretchH: 'all',
//         columns: [
//           { data: 'Emp ID', type: 'text' },
//           { data: 'Name', type: 'text' },
//           { data: 'Date', type: 'date', dateFormat: 'YYYY-MM-DD', correctFormat: true },
//           { data: 'Login Time', type: 'time', timeFormat: 'HH:mm' },
//           { data: 'Logout Time', type: 'time', timeFormat: 'HH:mm' },
//           { data: 'Break Time', type: 'time', timeFormat: 'HH:mm' },
//           { data: 'Resumed Time', type: 'time', timeFormat: 'HH:mm' }
//         ],
//         readOnly: true,
//         height: 'auto',
//         width: '100%'
//       });
//     });
//   });



//
// angular.module('attendanceApp')
//   .controller('adminController', function ($scope, $timeout) {
//     const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//
//     const formatted = records.map(r => [
//       r.empId,
//       r.name,
//       r.date,
//       r.login,
//       r.break || '',
//       r.resumed || '',
//       r.logout
//     ]);
//
//     $timeout(() => {
//       // const container = document.getElementById('attendanceGrid');
//       const container = $('#attendanceGrid')[0];
//
//
//       new Handsontable(container, {
//         data: formatted,
//         colHeaders: [
//           'Employee ID',
//           'Name',
//           'Date',
//           'Login Time',
//           'Break Time',
//           'Resumed Time',
//           'Logout Time'
//         ],
//         rowHeaders: true,//enabkes row numbers(1,2,3,..)
//         stretchH: 'all',
//         with: '100%',
//         readOnly: true,//makes entire grif non editable
//         height: 'auto',//Automatically adjusts the height of the grid to fit its content.
//         licenseKey: 'non-commercial-and-evaluation'
//
//       });
//     }, 0);
//   });






//
// angular.module('attendanceApp')
//   .controller('adminController', function ($scope, $http, $timeout) {
//     const currentEmp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//
//     if (!currentEmp.empId || !currentEmp.isAdmin) {
//       alert('Access denied. You are not an admin.');
//       return;
//     }
//
//     $http.get(`http://127.0.0.1:8000/api/admin-report?empId=${currentEmp.empId}`)
//       .then(response => {
//         const data = response.data;
//
//         const formatted = data.map(r => [
//           r.employee_emp_id,
//           r.employee_name,
//           r.date,
//           r.login || '',
//           r.break_time || '',
//           r.resumed || '',
//           r.logout || ''
//         ]);
//
//         $timeout(() => {
//           const container = document.getElementById('attendanceGrid');
//
//           new Handsontable(container, {
//             data: formatted,
//             colHeaders: [
//               'Employee ID',
//               'Name',
//               'Date',
//               'Login Time',
//               'Break Time',
//               'Resumed Time',
//               'Logout Time'
//             ],
//             rowHeaders: true,
//             stretchH: 'all',
//             readOnly: true,
//             height: 'auto',
//             licenseKey: 'non-commercial-and-evaluation'
//           });
//         }, 0);
//       })
//       .catch(error => {
//         alert(error.data?.error || 'Failed to load admin report.');
//         console.error(error);
//       });
//   });






angular.module('attendanceApp')
  .controller('adminController', function ($scope, $http, $timeout) {
    const currentEmp = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
    const token = localStorage.getItem('authToken');

    if (!currentEmp.empId || !currentEmp.isAdmin) {
      alert('Access denied. You are not an admin.');
      return;
    }

    const headers = {
      'Authorization': `Token ${token}`,
      'Content-Type': 'application/json'
    };

    $http.get(`http://127.0.0.1:8000/api/admin-report?empId=${currentEmp.empId}`, { headers })
      .then(response => {
        const data = response.data;

        const formatted = data.map(r => [
          r.employee_emp_id,
          r.employee_name,
          r.date,
          r.login || '',
          r.break_time || '',
          r.resumed || '',
          r.logout || ''
        ]);

        $timeout(() => {
          const container = document.getElementById('attendanceGrid');

          new Handsontable(container, {
            data: formatted,
            colHeaders: [
              'Employee ID',
              'Name',
              'Date',
              'Login Time',
              'Break Time',
              'Resumed Time',
              'Logout Time'
            ],
            rowHeaders: true,
            stretchH: 'all',
            readOnly: true,
            height: 'auto',
            licenseKey: 'non-commercial-and-evaluation'
          });
        }, 0);
      })
      .catch(error => {
        alert(error.data?.error || 'Failed to load admin report.');
        console.error(error);
      });
  });
