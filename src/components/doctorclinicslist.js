var React = require('react');
var Link = require('react-router').Link;

var DoctorClinicsList = React.createClass({

    render: function () {
        console.log("DoctorClinicsList", this.props.doctor)
        var clinicNodes = this.props.data.map(function (clinic) {
            return (
                <DoctorClinic key={clinic.id.clinic_id} data={clinic}/>
            );
        });
        return <div> {clinicNodes} </div>;
    }
});

var DoctorClinic = React.createClass({

    getInitialState()
    {
        return {
            showmap: '(show map)'
        };
    },

    handleChange: function (field, e) {
        console.log("MAP fired, field: ", field, "e: ", e);
        var showmap = e.target.checked ? '(hide map)' : '(show map)';
        this.setState({
            showmap: showmap
        })
    },

    render: function () {
        return (
            <div>
                <Link to={`/clinics/${this.props.data.id.clinic_id}`}><span
                    className="clinica">{this.props.data.commercial_name}</span></Link><span>, Preço: {this.props.data.price.toFixed(2)}
                €</span><span
                className="endereco">{this.props.data.address}</span><label className="collapse"
                                                                            htmlFor={this.props.data.id.clinic_id+'-'+this.props.data.id.doctor_id}><span
                className="minutes">{this.state.showmap}</span></label>
                <input id={this.props.data.id.clinic_id+'-'+this.props.data.id.doctor_id} type="checkbox"
                       onChange={this.handleChange.bind(this, 'map')}/>

                <div>
                    <iframe
                        width="520"
                        height="250"
                        frameBorder="0" style={{border:0}}
                        src={"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.data.address)}
                        allowFullScreen>
                    </iframe>
                </div>
            </div>
        );
    }
});

module.exports = DoctorClinicsList;