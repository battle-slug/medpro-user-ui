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
          		<h2 className="alert__title">O compromisso foi salvo com sucesso</h2>
          		<p id="success-header" className="alert__text alert__text--additional"></p>
          		<p id="success-text" className="alert__text">Verifique seu e-mail para confirmação de compromisso. Você será redirecionado para a página inicial em breve.</p>
          	</div>
          </div>
        );
    }
});

MakeAppointmentModalWindow.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = MakeAppointmentModalWindow;
