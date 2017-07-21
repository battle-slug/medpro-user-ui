var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var SendFeedbackModalWindow = React.createClass({

    componentDidMount: function() {
        setTimeout(function() { window.location='/'; }, 5000);
    },

    closeWindow: function() {
        this.context.history.pushState(null, '/')
    },

    render: function () {
        return (
          <div id="success-alert" className="alert">
          	<div className="alert-block alert-block--success">
          		<h2 className="alert__title">Mensagem foi enviada</h2>
          		<p id="success-header" className="alert__text alert__text--additional"></p>
          		<p id="success-text" className="alert__text">Nos recebemos o seu e-mail e responderemos em breve</p>
          		<button id="success-alert-closeButton" className="btn btn--center" onClick={this.closeWindow}>
          			<span>Fechar</span>
          		</button>
          		<a id="success-alert-close" className="alert__close" onClick={this.closeWindow}>
                <i className="fa fa-close" aria-hidden="true"></i>
          		</a>
          	</div>
          </div>
        );
    }
});

SendFeedbackModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = SendFeedbackModalWindow;
