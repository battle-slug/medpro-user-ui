var React = require('react');
import Doctor from './Doctor.js'

var DoctorsList = React.createClass({
    render: function () {
        var doctorNodes = this.props.data.map(function (doctor) {
            return (
              <li key={doctor.doctor_id}>
                <Doctor data={doctor}>
                </Doctor>
              </li>
            );
        });

        return (
            <ul className="doctor doctor--user">{doctorNodes}</ul>
        );
    }
});

module.exports = DoctorsList;
