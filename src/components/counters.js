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
            <div id="top-counters">
                <div className="counter">
                    <div className="count">{this.state.data.quantityOfAppointments}</div>
                    <div className="title">marcaçoes
                        por dia
                    </div>
                </div>
                <div className="counter">
                    <div className="count">{this.state.data.quantityOfClinics}</div>
                    <div className="title">clinicas em
                        base
                    </div>
                </div>
                <div className="counter">
                    <div className="count">{this.state.data.quantityOfDoctors}</div>
                    <div className="title">especialistas
                        em base
                    </div>
                </div>
                <div className="counter">
                    <div className="count">{this.state.data.quantityOfReviews}</div>
                    <div className="title">avaliaçoes</div>
                </div>
            </div>
        );
    }
});

module.exports = Counters