var React = require('react');
var Link = require('react-router').Link;
import Clinic from './Clinic.js'

var ClinicsList = React.createClass({
  render: function () {
    var clinicNodes = this.props.clinicsList.map(clinic =>
          <li key={clinic.clinic_id}>
            <Clinic data={clinic} {...this.props}>
            </Clinic>
          </li>);

    return (
      <ul className="doctor doctor--user">{clinicNodes}</ul>
    );
  }
});


module.exports = ClinicsList;
