var React = require('react');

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
              <div className="counter__number">{this.state.data.quantityOfAppointments}</div>
              <a className="counter__value">marcaçoes por dia</a>
            </li>
            <li className="counter__item">
              <div className="counter__number">{this.state.data.quantityOfClinics}</div>
              <a className="counter__value">clinicas em base</a>
            </li>
            <li className="counter__item">
              <div className="counter__number">{this.state.data.quantityOfDoctors}</div>
              <a className="counter__value">especialistas em base</a>
            </li>
            <li className="counter__item">
              <div className="counter__number">{this.state.data.quantityOfReviews}</div>
              <a className="counter__value">avaliaçoes</a>
            </li>
          </ul>
        );
    }
});

module.exports = Counters
