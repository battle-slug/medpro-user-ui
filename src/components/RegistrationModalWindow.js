var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var RegistrationModalWindow = React.createClass({

    componentDidMount: function() {
        setTimeout(function() { window.location='/login'; }, 5000);
    },

    closeWindow: function() {
        this.context.history.pushState(null, '/')
    },

    render: function () {
        return (
          <div id="success-alert" className="alert">
          	<div className="alert-block alert-block--success">
          		<h2 className="alert__title">Nova conta clínica foi registrada com sucesso</h2>
          		<p id="success-header" className="alert__text alert__text--additional"></p>
          		<p id="success-text" className="alert__text">Verifique o seu e-mail para a ativação da conta. Você será redirecionado para a página de login em breve.</p>
          		<button id="success-alert-closeButton" className="btn btn--center"
                        onClick={this.closeWindow}>
          			<span>Fechar</span>
          		</button>
          		<a id="success-alert-close" className="alert__close">
                <i className="fa fa-close" aria-hidden="true" onClick={this.closeWindow}></i>
          		</a>
          	</div>
          </div>
        );
    }
});

RegistrationModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = RegistrationModalWindow;
