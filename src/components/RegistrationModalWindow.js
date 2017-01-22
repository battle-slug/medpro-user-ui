var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var RegistrationModalWindow = React.createClass({

    componentDidMount: function() {
        setTimeout(function() { window.location='/login'; }, 5000);
    },

    render: function () {
        return (
          <div id="success-alert" className="alert">
          	<div className="alert-block alert-block--success">
          		<h2 className="alert__title">Registration successful</h2>
          		<p id="success-header" className="alert__text alert__text--additional"></p>
          		<p id="success-text" className="alert__text">Please check your email for account activation. You will be redirected to login page shortly.</p>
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
                    <div className="title">Registration successful</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div>
                    <div className="messages">
                        <label>Please check your email for account activation. You will be redirected to login page shortly.</label>
                    </div>
                    <div className="messages">
                        <label></label>
                    </div>
                </div>
            </div>*/
        );
    }
});

RegistrationModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = RegistrationModalWindow;
