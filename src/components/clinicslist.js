var React = require('react');
var Link = require('react-router').Link;
import Clinic from './Clinic.js'

var ClinicsList = React.createClass({
    render: function () {
        var clinicNodes = this.props.data.map(function (clinic) {
            return (
              <li key={clinic.clinic_id}>
                <Clinic data={clinic}>
                </Clinic>
              </li>

              /*<Clinic key={clinic.clinic_id} data={clinic}>
              </Clinic>*/
            );
        });

        return (
          <ul className="doctor doctor--user">{clinicNodes}</ul>
          /*<div> {clinicNodes} </div>*/
        );
    }
});


module.exports = ClinicsList;
