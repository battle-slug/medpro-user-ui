var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var MakeAppointmentModalWindow = React.createClass({

    componentDidMount: function() {
        var self = this;
        setTimeout(function() { self.context.history.pushState(null, '/search/doctors?page=1&orderBy=rating'); }, 5000);
    },

    render: function () {
        return (
          <div id="success-alert" className="alert">
          	<div className="alert-block alert-block--success">
          		<h2 className="alert__title">Scheduling successful</h2>
          		<p id="success-header" className="alert__text alert__text--additional"></p>
          		<p id="success-text" className="alert__text">Please check your email for appointment confirmation. You will be redirected to main page shortly.</p>
          	</div>
          </div>
        );
    }
});

MakeAppointmentModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = MakeAppointmentModalWindow;
