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
          		<button id="success-alert-closeButton" className="btn btn--center">
          			<span>Fechar</span>
          		</button>
          		<a id="success-alert-close" className="alert__close">
                <i className="fa fa-close" aria-hidden="true"></i>
          		</a>
          	</div>
          </div>

            /*<div id="div_success" className="brd">
                <div className="header">
                    <div className="comment"></div>
                    <div className="title">Scheduling successful</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div>
                    <div className="messages">
                        <label>Please check your email for appointment confirmation. You will be redirected to main page shortly.</label>
                    </div>
                    <div className="messages">
                        <label></label>
                    </div>
                </div>
            </div>*/
        );
    }
});

MakeAppointmentModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = MakeAppointmentModalWindow;
