var React = require('react');
var Link = require('react-router').Link;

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

          /*<div className="similars">
            <div>Clínicas parecidas:</div>
            {clinNodes}
          </div>*/
        )
    }
});

var SimilarClinic = React.createClass({
    render: function () {
        return (
          <li className="doctor__item">
						<div className="doctor__image doctor__image--clinic-image">
							<Link to={`/clinics/${this.props.data.clinic_id}`}>
								<img src={'/resources/pics/' + this.props.data.image + '.png'} alt="Clinic's title" width="115" height="115"/>
							</Link>
						</div>
						<div className="doctor__block">
							<div className="doctor__title">
								<h2 className="doctor__name">
									<Link to={`/clinics/${this.props.data.clinic_id}`}>{this.props.data.commercial_name}</Link>
								</h2>
								<div className="rating">
									<div className="rating__block">
										<span className="rating__name">Rating</span>
										<span className="rating__value">3</span>
										<span className="rating__overall">5</span>
									</div>
									<div className="rating__block">
										<span className="rating__name">Avaliações</span>
										<span className="rating__value">8</span>
									</div>
								</div>
							</div>

							<div className="doctor__contacts">
								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Address</span>
									<span className="doctor__contacts-data">Braga, Aparecao, Avenida General Norton de Matos, 13-2º</span>
									<input type="checkbox" id="show-clinic-map-11" className="show-input show-input--map"/>
									<label htmlFor="show-clinic-map-11" className="show-label show-label--map"></label>
									<div className="map">
										<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2985.682368318698!2d-8.426259134568996!3d41.55447412924915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x149baa3c84b215c9!2sCardiobraga!5e0!3m2!1sru!2sru!4v1480618663622" width="540" height="450"  style={{border: '0'}} allowFullScreen></iframe>
									</div>
								</div>
								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Horario</span>
									<span className="doctor__contacts-data">9.00 — 19.00</span>
								</div>
							</div>
							<button type="button" className="btn btn--center btn--small">
								<span>Marcar consulta</span>
							</button>
						</div>
					</li>

          /*<div>
              <div><Link to={`/clinics/${this.props.data.clinic_id}`}><img
                  className="photo_circular photo_small"
                  src={'/resources/pics/' + this.props.data.image + '.png'}/></Link></div>
              <div><Link
                  to={`/clinics/${this.props.data.clinic_id}`}
                  className="name">{this.props.data.commercial_name}</Link></div>
          </div>*/
        )
    }
});


module.exports = SimilarClinicsList;
