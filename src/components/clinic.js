var React = require('react');
var Link = require('react-router').Link;
import SpecialityList from './specialitylist.js'


var ClinMarcar = React.createClass({
    render: function () {
        return (
            <Link to={`/clinics/${this.props.data.clinic_id}`}><span className="marcar">*Marcar consulta</span></Link>
        )
    }
});

var Clinic = React.createClass({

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
            <div className="person">
                <div className="photo">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}><img className="regular"
                                                                            src={'/resources/pics/' + this.props.data.image + '.png'}/></Link>
                </div>

                <div className="info">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}><h1> {this.props.data.commercial_name}</h1>
                    </Link>
                    <br/>
                    <br/>


                    <div className="description">{this.props.data.description}</div>

                    {this.props.ind ? null : <ClinMarcar data={this.props.data}/>}

                    <div className="break"></div>

                    <div>
                        <label className="collapse" htmlFor={this.props.data.clinic_id}><span
                            className="endereco">{this.props.data.address}</span><span
                            className="minutes">{this.state.showmap}</span></label>
                        <input id={this.props.data.clinic_id} type="checkbox"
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

                    <div className="rating">
                        <span className="title"> Rating </span> <span
                        className="bal"> {this.props.data.rating}</span><span className="total-bal">/10</span></div>
                    <div className="avaliacoes">
                        <span className="title">Avaliações</span> <span
                        className="bal">{this.props.data.reviewsNumber}</span>
                    </div>
                </div>
                <div className="break"></div>
            </div>
        );
    }
});

module.exports = Clinic;