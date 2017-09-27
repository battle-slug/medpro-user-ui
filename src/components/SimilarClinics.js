var React = require('react');
var Link = require('react-router').Link;

import {USER_PIC_PATH, GOOGLE_MAPS_API_KEY} from './env_variables.js'

var SimilarClinicsList = React.createClass({
    getInitialState: function () {
        return {data: []};
    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.data.clinic_id != null) {
            $.ajax({
                url: "/api/alike/clinics/" + nextProps.data.clinic_id,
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
        var clinicNodes = this.state.data.map(function (clinic) {
          return (
            <SimilarClinic key={clinic.clinic_id} data={clinic}>
            </SimilarClinic>
          );
        });
        return (
          <section className="doctor__section">
            <h3 className="doctor__header">Clínicas parecidos</h3>
            <ul className="doctor doctor--user doctor--recommend">
              {clinicNodes}
            </ul>
          </section>
        )
    }
});

var SimilarClinic = React.createClass({
  render: function () {
    return (
      <li className="doctor__item">
				<div className="doctor__image doctor__image--clinic-image">
					{this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
					<Link to={`/clinics/${this.props.data.clinic_id}`}>
						<img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.commercial_name} width="115" height="115"/>
					</Link>}
				</div>
				<div className="doctor__block">
					<div className="doctor__title">
						<h2 className="doctor__name">
							<Link to={`/clinics/${this.props.data.clinic_id}`}>{this.props.data.commercial_name}</Link>
						</h2>
						<div className="rating">
							<div className="rating__block">
								<span className="rating__name">Rating</span>
								<span className="rating__value">{this.props.data.rating}</span>
								<span className="rating__overall">5</span>
							</div>
							<div className="rating__block">
								<span className="rating__name">Avaliações</span>
								<span className="rating__value">{this.props.data.reviewsNumber}</span>
							</div>
						</div>
					</div>

					<div className="doctor__contacts">
						<div className="doctor__contacts-item">
							<span className="doctor__contacts-title">Address</span>
							<span className="doctor__contacts-data">{this.props.data.address}</span>
							<input type="checkbox" id={'show-clinic-map-' + this.props.data.clinic_id} className="show-input show-input--map"/>
							<label htmlFor={'show-clinic-map-' + this.props.data.clinic_id} className="show-label show-label--map"></label>
							<div className="map">
								<iframe  src= {"https://www.google.com/maps/embed/v1/place?q="+encodeURIComponent(this.props.data.address)+"&key="+GOOGLE_MAPS_API_KEY} width="540" height="450" allowFullScreen></iframe>
							</div>
						</div>

						<div className="doctor__contacts-item">
							<span className="doctor__contacts-title">Horario</span>
							<span className="doctor__contacts-data">{this.props.data.schedule}</span>
						</div>
					</div>
					<button type="button" className="btn btn--center btn--small">
						<span>Marcar consulta</span>
					</button>
				</div>
			</li>
    )
  }
});


module.exports = SimilarClinicsList;
