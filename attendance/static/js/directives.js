angular.module('attendanceApp')
  .directive('employeeInfo', function () {
    return {
      restrict: 'E',//E means this directive can only be used as an Element, like <employee-info></employee-info>.
      scope: {
        empId: '=',
        empName: '=',
        date: '='
      },
      template: `
        <input type="text" class="form-control mb-3" ng-model="empId" placeholder="Employee ID" readonly>
        <input type="text" class="form-control mb-3" ng-model="empName" placeholder="Employee Name" readonly>
        <input type="date" class="form-control mb-3" ng-value="date" readonly>
      `//This defines the HTML template that the directive will render.
    };
  });
//empId, empName, and date are passed from the parent controller into the directive using two-way binding (=).

//Any changes made to these values inside the directive will reflect in the parent, and vice versa.

//template: ...	Renders read-only input fields for empId, empName, and date.

