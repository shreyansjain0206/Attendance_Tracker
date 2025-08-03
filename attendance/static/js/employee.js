// // // const emp = JSON.parse(localStorage.getItem('currentEmployee'));
// // // if (!emp) window.location.href = 'index.html';// move back to login page

// // // $('#empId').val(emp.empId);
// // // $('#empName').val(emp.name);
// // // $('#date').val(new Date().toISOString().split('T')[0]);//gets date from id date then gets cuureent date from newdate() and convert it into isostring format which is "2025-06-11T08:50:32.523Z" and split tit from T and get  2025-6-11
// // // $('#attendanceForm').submit(function(e) {
// // //   e.preventDefault();

// // //   const record = {
// // //     empId: emp.empId,
// // //     name: emp.name,
// // //     date: $('#date').val(),
// // //     login: $('#loginTime').val(),
// // //     logout: $('#logoutTime').val()
// // //   };

// // //   const allRecords = JSON.parse(localStorage.getItem('attendanceRecords')) || [];//getting records from local storage or null if no record[] 
// // //   allRecords.push(record);//push a new reocrd to all records 
// // //   localStorage.setItem('attendanceRecords', JSON.stringify(allRecords));//convert the allrecords into string and push it to local storage under attendance reords

// // //   $('#msg').show();
// // //   setTimeout(() => window.location.href = 'index.html', 1500);//if msg is success then it will move to login page in few seconds 
// // // });


// // // Get current employee from localStorage



// // const emp = JSON.parse(localStorage.getItem('currentEmployee'));

// // // Redirect to login page if no employee is logged in
// // if (!emp) window.location.href = 'index.html';

// // // Pre-fill fields
// // $('#empId').val(emp.empId);
// // $('#empName').val(emp.name);
// // $('#date').val(new Date().toISOString().split('T')[0]);

// // // Mark Login Time
// // $('#markLogin').click(function () {
// //   const now = new Date().toTimeString().slice(0, 5); // Format: HH:MM
// //   $('#loginTime').val(now);
// // });

// // // Mark Logout Time
// // $('#markLogout').click(function () {
// //   const now = new Date().toTimeString().slice(0, 5); // Format: HH:MM
// //   $('#logoutTime').val(now);
// // });

// // // Submit form and store attendance
// // $('#attendanceForm').submit(function (e) {
// //   e.preventDefault();

// //   const record = {
// //     empId: emp.empId,
// //     name: emp.name,
// //     date: $('#date').val(),
// //     login: $('#loginTime').val(),
// //     logout: $('#logoutTime').val()
// //   };

// //   const allRecords = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
// //   allRecords.push(record);
// //   localStorage.setItem('attendanceRecords', JSON.stringify(allRecords));

// //   $('#msg').show();
// //   setTimeout(() => window.location.href = 'index.html', 1500); // Redirect after 1.5s
// // });







// const emp = JSON.parse(localStorage.getItem('currentEmployee'));

// // Redirect to login page if not logged in
// if (!emp) window.location.href = 'index.html';

// // Pre-fill fields
// $('#empId').val(emp.empId);
// $('#empName').val(emp.name);
// $('#date').val(moment().format('YYYY-MM-DD'));//date field with today’s date in the format YYYY-MM-DD using Moment.js (e.g., 2025-06-22).

// // Mark Login
// $('#markLogin').click(function () {
//   const now = moment().format('HH:mm');//get the current time
//   $('#loginTime').val(now);
// });

// // Mark Logout
// $('#markLogout').click(function () {
//   const now = moment().format('HH:mm');
//   $('#logoutTime').val(now);
// });

// // Submit Form
// $('#attendanceForm').submit(function (e) {
//   e.preventDefault();

//   const record = {
//     empId: emp.empId,
//     name: emp.name,
//     date: $('#date').val(),
//     login: $('#loginTime').val(),
//     logout: $('#logoutTime').val()
//   };

//   const allRecords = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//   allRecords.push(record);
//   localStorage.setItem('attendanceRecords', JSON.stringify(allRecords));

//   $('#msg').show();
//   setTimeout(() => window.location.href = 'index.html', 1500);
// });
