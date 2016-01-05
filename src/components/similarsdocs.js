var React = require('react');
var Link = require('react-router').Link;

var DocSimList = React.createClass({
    getInitialState: function () {
        return {data: []};
    },

    componentWillReceiveProps: function (nextProps) {

        $.ajax({
            url: "/api/alike/doctors/" + nextProps.doctor.doctor_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({
                    data: data
                })

            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },


    render: function () {

            var docNodes = this.state.data.map(function (doc) {
                return (
                    <DocSim key={doc.doctor_id} data={doc}>
                    </DocSim>
                );
            });
            return (
                <div id="parcedias">
                    Especialistas parecidos:
                    {docNodes}
                </div>
            )
    }
});

var DocSim = React.createClass({
    render: function () {
        return (
            <div className="person">
                <Link to={`/doctors/${this.props.data.doctor_id}`}><img
                    className="circular-parecidos"
                    src={'/resources/pics/' + this.props.data.image + '.png'}/></Link> <Link
                to={`/doctors/${this.props.data.doctor_id}`}
                className="name">{this.props.data.firstName} {this.props.data.lastName} </Link> <span
                data-rating="0">{this.props.data.rating}</span>
                <span data-aval="0">{this.props.data.reviewsNumber}</span>
            </div>
        )
    }
});

module.exports = DocSimList;