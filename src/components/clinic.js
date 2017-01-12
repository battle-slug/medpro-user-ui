var React = require('react');
var Link = require('react-router').Link;
import SpecialityList from './SpecialityList.js'
import {PIC_PATH} from './env_variables.js'

var ClinicMakeAppointment = React.createClass({
    render: function () {
        return (
          <button type="button" className="btn btn--center btn--small">
            <Link to={`/clinics/${this.props.data.clinic_id}`} style={{textDecoration: 'none', color: 'white'}}>Marcar consulta</Link>
          </button>
        );
    }
});

var Clinic = React.createClass({

    render: function () {
        console.log("Rendering clinic, ", this.props.data)
        return (
          <article className="doctor__item">
						<div className="doctor__image doctor__image--clinic-image">
              {this.props.ind === 'isClinicPage' ?
              <img src={this.props.data.image ? PIC_PATH + this.props.data.image : '/resources/pics/no_logo.png'} alt="Clinic's name" width="115" height="115"/> :
              <Link to={`/clinics/${this.props.data.clinic_id}`}>
                <img src={this.props.data.image ? PIC_PATH + this.props.data.image : '/resources/pics/no_logo.png'}
                     alt="Clinic's name" width="115" height="115"/>
              </Link>}
						</div>
						<div className="doctor__block">
              {this.props.ind === 'isClinicPage' ? null :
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
                </div>}
							<p className="doctor__describe">{this.props.data.description}</p>

							<div className="doctor__contacts">
								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Address</span>
									<span className="doctor__contacts-data">{this.props.data.address}</span>

									<input type="checkbox" id={this.props.data.clinic_id} className="show-input show-input--map"/>
									<label htmlFor={this.props.data.clinic_id} className="show-label show-label--map"></label>
									<div className="map">
										<iframe
                    src= {"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.data.address)}
                    width="540" height="450" style={{border: 0}} allowFullScreen></iframe>
									</div>
								</div>

								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Horario</span>
									<span className="doctor__contacts-data">{this.props.data.schedule}</span>
								</div>
							</div>
              {this.props.ind ? null : <ClinicMakeAppointment data={this.props.data}/>}
						</div>
					</article>

            /*<div className="clinica">
                <div className="photo_container">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}>
                      <img src={this.props.data.image ? PIC_PATH + this.props.data.image : '/resources/pics/no_logo.png'}
                           className="photo_circular"/></Link>
                </div>

                <div className="info_container">
                    <div className="ratings">
                        <div className="name">
                            <Link to={`/clinics/${this.props.data.clinic_id}`}>
                                <h1>{this.props.data.commercial_name}</h1></Link>
                        </div>
                        <div className="rating">
                            <div className="title">Rating</div>
                            <div className="value">{this.props.data.rating}</div>
                            <div className="total">/10</div>
                        </div>
                        <div className="aval">
                            <div className="title">Avaliações</div>
                            <div className="value">{this.props.data.reviewsNumber}</div>
                        </div>
                    </div>

                    <div className="descr">
                        {this.props.data.description}
                    </div>

                    <div className="buttons">
                        {this.props.ind ? null : <ClinMarcar data={this.props.data}/>}
                        <div className="worktime">
                            {this.props.data.schedule}
                        </div>
                    </div>

                    <div className="list">
                        <div className="row">
                            <div>{this.props.data.address}</div>

                            <div>
                                <input type="checkbox" id={this.props.data.clinic_id}/><label
                                htmlFor={this.props.data.clinic_id}>(click to show map)</label>

                                <div className="map brd">
                                    <iframe
                                        width="520"
                                        height="250"
                                        frameBorder="0" style={{border:0}}
                                        src={"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.data.address)}
                                        allowFullScreen>
                                    </iframe>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>*/
        );
    }
});

module.exports = Clinic;
