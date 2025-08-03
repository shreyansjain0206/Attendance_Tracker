// angular.module('attendanceApp')
//   .controller('reportController', function () {
//     const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//     const categories = [];
//     const loginData = [];
//     const logoutData = [];

//     records.forEach(r => {
//       categories.push(r.date);
//       loginData.push(parseFloat(r.login));
//       logoutData.push(parseFloat(r.logout));
//     });

//     Highcharts.chart('attendanceChart', {
//       chart: { type: 'line' },
//       title: { text: 'Login and Logout Times (Past Week)' },
//       xAxis: { categories },
//       yAxis: {
//         title: { text: 'Time (24h)' },
//         min: 0,
//         max: 24
//       },
//       series: [
//         { name: 'Login Time', data: loginData },
//         { name: 'Logout Time', data: logoutData }
//       ]
//     });
//   });


// angular.module('attendanceApp')
//   .controller('reportController', function () {
//     const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];
//     const categories = [];
//     const loginData = [];
//     const logoutData = [];

//     records.forEach(r => {
//       categories.push(r.date);
//       loginData.push(parseFloat(r.login.replace(':', '.')));
//       logoutData.push(parseFloat(r.logout.replace(':', '.')));
//     });

//     Highcharts.chart('attendanceChart', {
//       chart: { type: 'line' },
//       title: { text: 'Login and Logout Times (Past Week)' },
//       xAxis: { categories },
//       yAxis: {
//         title: { text: 'Time (24h)' },
//         min: 0,
//         max: 24
//       },
//       series: [
//         { name: 'Login Time', data: loginData },
//         { name: 'Logout Time', data: logoutData }
//       ]
//     });
//   });

// angular.module('attendanceApp')
//   .controller('reportController', function () {
//     const currentUser = JSON.parse(localStorage.getItem('currentEmployee') || '{}');
//     const records = JSON.parse(localStorage.getItem('attendanceRecords')) || [];

//     const today = moment();
//     const pastWeek = moment().subtract(6, 'days');

//     const categories = [];
//     const loginData = [];
//     const logoutData = [];

//     function timeToDecimal(t) {
//       if (!t) return 0;
//       const [h, m] = t.split(':').map(Number);
//       return h + m / 60;
//     }

//     const filtered = records.filter(r => {
//       return r.empId === currentUser.empId &&
//         moment(r.date).isBetween(pastWeek, today, 'day', '[]');
//     });

//     filtered.sort((a, b) => new Date(a.date) - new Date(b.date));

//     filtered.forEach(r => {
//       categories.push(moment(r.date).format('ddd DD'));
//       loginData.push(timeToDecimal(r.login));
//       logoutData.push(timeToDecimal(r.logout));
//     });

//     Highcharts.chart('attendanceChart', {
//       chart: { type: 'line' },
//       title: { text: 'Your Weekly Login & Logout Times' },
//       xAxis: { categories },
//       yAxis: {
//         title: { text: 'Time (24h)' },
//         min: 0,
//         max: 24,
//         tickInterval: 2,
//         labels: {
//           formatter: function() {
//             // Convert decimal hour back to HH:mm format for yAxis label
//             const h = Math.floor(this.value);
//             const m = Math.round((this.value - h) * 60);
//             return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
//           }
//         }
//       },
//       tooltip: {
//         formatter: function () {
//           const h = Math.floor(this.y);
//           const m = Math.round((this.y - h) * 60);
//           const timeStr = `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
//           return `<b>${this.series.name}</b>: ${timeStr}<br/>Date: ${this.x}`;
//         }
//       },
//       series: [
//         { name: 'Login Time', data: loginData },
//         { name: 'Logout Time', data: logoutData }
//       ]
//     });
//   });







angular.module('attendanceApp')
  .controller('reportController', function ($scope, reportService, employeeService) {
    const emp = employeeService.getCurrentEmployee();
    const empId = emp.empId;

    if (!empId) {
      console.error('No employee logged in.');
      return;
    }

    reportService.getAttendanceForCurrentUser(empId)
      .then(function(records) {
        const today = moment();
        const pastWeek = moment().subtract(6, 'days');

        const categories = [];//x-axix 
        const loginData = [];//y-axix
        const logoutData = [];//y-axis

        function timeToDecimal(t) {
          if (!t) return 0;
          const [h, m] = t.split(':').map(Number);
          return h + m / 60;
        }//Converts a time string like "09:30" to a decimal format (9.5) for charting.



        const filtered = records.filter(r =>
          moment(r.date).isBetween(pastWeek, today, 'day', '[]')
        ).sort((a, b) => new Date(a.date) - new Date(b.date));

        filtered.forEach(r => {
          categories.push(moment(r.date).format('ddd DD'));
          loginData.push(timeToDecimal(r.login));
          logoutData.push(timeToDecimal(r.logout));
        });

        Highcharts.chart('attendanceChart', {
          chart: { type: 'line' },
          title: { text: 'Your Weekly Login & Logout Times' },
          xAxis: { categories },
          yAxis: {
            title: { text: 'Time (24h)' },
            min: 0,
            max: 24,
            tickInterval: 2,//Intervals every 2 hours (e.g., 0, 2, 4, ..., 24)
            labels: {
              formatter: function () {
                const h = Math.floor(this.value);
                const m = Math.round((this.value - h) * 60);//// Convert remaining decimal to minutes
                return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
              }
            }
          },
          tooltip: {
            formatter: function () {
              const h = Math.floor(this.y);
              const m = Math.round((this.y - h) * 60);
              return `<b>${this.series.name}</b>: ${h}:${m < 10 ? '0' + m : m}<br/>Date: ${this.x}`;
            }//for hovering to login /logout time and date 
          },
          series: [
            { name: 'Login Time', data: loginData ,color : ' #FF5733'},
            { name: 'Logout Time', data: logoutData }
          ]
        });
      })
      .catch(function(err) {
        console.error('Failed to load report:', err);
      });
  });
