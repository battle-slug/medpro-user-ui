var React = require('react');
var Link = require('react-router').Link;

var ClinSimList = React.createClass({
    getInitialState: function() {
        return {data: []};
    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.clinic.clinic_id != null) {
            $.ajax({
                url: "/api/alike/clinics/" + nextProps.clinic.clinic_id,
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
        }

    },

    render: function () {
        var clinNodes = this.state.data.map(function (clin) {
            return (
                <ClinSim key={clin.clinic_id} data={clin}>
                </ClinSim>
            );
        });
        return (
            <div id="parcedias">
                Clinicas parecidos:
                {clinNodes}
            </div>
        )
    }
});

var ClinSim = React.createClass({
    render: function () {
        return (
            <div className="person">
                <Link to={`/clinics/${this.props.data.clinic_id}`}><img
                    className="regular-parecidos"
                    src={'/resources/pics/' + this.props.data.image + '.png'}/></Link> <Link
                to={`/clinics/${this.props.data.clinic_id}`}
                className="name">{this.props.data.commercial_name}</Link> <span
                data-rating="0">{this.props.data.rating}</span>
                <span data-aval="0">{this.props.data.reviewsNumber}</span>
            </div>
        )
    }
});


module.exports = ClinSimList;