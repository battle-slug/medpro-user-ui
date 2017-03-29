var React = require('react');
var Link = require('react-router').Link;

var Counters = React.createClass({

    loadCountersFromServer: function () {
        $.ajax({
            url: "/api/counters/",
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({data: data});
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getInitialState: function () {
        return {data: {}};
    },

    componentDidMount: function () {
        this.loadCountersFromServer();
    },


    render: function () {
      return (
        <ul className="counter">
          <li className="counter__item">
            <div className="counter__number">{this.state.data.quantityOfClinics}</div>
            <a href="/search/clinics/" className="counter__value counter__value--link">Clínicas</a>
          </li>
          <li className="counter__item">
            <div className="counter__number">{this.state.data.quantityOfDoctors}</div>
            <a href="/search/doctors/" className="counter__value counter__value--link">Especialistas</a>
          </li>
          <li className="counter__item">
            <div className="counter__number">{this.state.data.quantityOfReviews}</div>
            <span className="counter__value">Avaliações</span>
          </li>
          <li className="counter__item">
            <div className="counter__number">{this.state.data.quantityOfAppointments}</div>
            <span className="counter__value">Marcações hoje</span>
          </li>
        </ul>
      );
    }
});

module.exports = Counters
