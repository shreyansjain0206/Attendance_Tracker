// $(document).ready(function () {
//   const emp = JSON.parse(localStorage.getItem('currentEmployee'));
//   if (!emp) {
//     window.location.href = 'index.html';
//     return;
//   }

//   const allRecords = JSON.parse(localStorage.getItem('attendanceRecords')) || [];

//   // Get past 7 days as YYYY-MM-DD
//   const today = moment();
//   const past7Days = Array.from({ length: 7 }, (_, i) =>
//     today.clone().subtract(i, 'days').format('YYYY-MM-DD')
//   ).reverse();

//   const loginSeries = [];
//   const logoutSeries = [];

//   past7Days.forEach(date => {
//     const record = allRecords.find(r => r.empId === emp.empId && r.date === date);//matches date and emp id for every date and finds the record for the date for current emp

//     // Convert time (HH:mm) to timestamp for chart (e.g., 08:30 → 8.5)
//     const convertToHourDecimal = timeStr => {
//       if (!timeStr) return null;
//       const [hour, min] = timeStr.split(':').map(Number);//convert each time to decimal by splititng the time
//       return hour + min / 60;
//     };

//     loginSeries.push(convertToHourDecimal(record?.login));
//     logoutSeries.push(convertToHourDecimal(record?.logout));
//   });

//   Highcharts.chart('attendanceChart', {  //for each line chart
//     chart: {
//       type: 'line'
//     },
//     title: {
//       text: 'Login and Logout Times (Past 7 Days)'
//     },
//     xAxis: {
//       categories: past7Days,
//       title: { text: 'Date' }
//     },
//     yAxis: {
//       title: { text: 'Time (24h format)' },
//       min: 0,
//       max: 24,
//       tickInterval: 1,
//       labels: {
//         formatter: function () {
//           const hour = Math.floor(this.value);
//           const min = Math.round((this.value % 1) * 60);
//           return `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
//         }
//       }
//     },
//     tooltip: {
//       formatter: function () {
//         const val = this.y;
//         const hour = Math.floor(val);
//         const min = Math.round((val % 1) * 60);
//         return `<b>${this.series.name}</b><br>${this.x}: ${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
//       }
//     },
//     series: [
//       { name: 'Login Time', data: loginSeries },
//       { name: 'Logout Time', data: logoutSeries }
//     ]
//   });
// });
