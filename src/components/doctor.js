var React = require('react');
var Link = require('react-router').Link;
import ReviewsList from './Reviews.js'
import SimilarDoctorsList from './SimilarDoctors.js'
import DoctorClinicsList from './DoctorClinicsList.js'
import SpecialityList from './SpecialityList.js'
import {docIndDispatcher} from './dispatchers.js'

import {PIC_PATH} from './env_variables.js'

var IsPhotoUploadedOnThePage = React.createClass({
  render: function() {
    return (
      this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
      <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.firstName + ' ' + this.props.data.lastName} width="115" height="115"/>
    )
  }
});

var IsPhotoUploadedInTheList = React.createClass({
  render: function() {
    return(
      this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
      <Link to={`/doctors/${this.props.data.doctor_id}`}>
        <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.firstName + ' ' + this.props.data.lastName} width="115" height="115"/>
      </Link>
    )
  }
});

var Doctor = React.createClass({

    handleSchedule: function () {
        docIndDispatcher(this.props.data)
    },

    render: function () {
        return (
            /*<div className="person">
                <div className="photo_container">
                    {this.props.ind === 'isDoctorPage' ?
                    <img src={'/resources/pics/' + this.props.data.image + '.png'} className="photo_circular"/> :
                        <Link to={`/doctors/${this.props.data.doctor_id}`}><img
                            src={this.props.data.image?PIC_PATH+this.props.data.image:'/resources/pics/no_photo.png'}
                            className="photo_circular"/></Link>}


                    <div>esperiençia</div>
                    <div> {new Date().getFullYear() - this.props.data.startedWorking} anos
                    </div>
                </div>

                <div className="info_container">
                    <div className="ratings">
                        <div className="name">
                            {this.props.ind === 'isDoctorPage' ? null :
                                <Link to={`/doctors/${this.props.data.doctor_id}`}>
                                    <h1>{this.props.data.firstName} {this.props.data.lastName}</h1></Link>}

                            {this.props.ind === 'isDoctorPage' ? null : <h2>{this.props.data.specialitiesInString}</h2>}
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
                    <div className="descr">{this.props.data.description}</div>


                    <div className="buttons">


                        <Link to={`/schedule`} className="button" onClick={this.handleSchedule}>Marcar consulta</Link>

                        /*<div className="price">
                            <div
                                className="title">{this.props.data.price == null || this.props.ind  === 'isDoctorPage' ? null : 'Preço: '}</div>
                            <div className="value">{this.props.data.price != null && this.props.ind != 'isDoctorPage' ? this.props.data.price.toFixed(2) + ' €' : this.props.data.price == null && this.props.ind!=='isDoctorPage' && this.props.data.clinics.length > 0 ? this.props.data.clinics[0].price.toFixed(2) + ' €' : null}</div>
                        </div>
                    </div>

                    {this.props.ind ==='isClinicPage' ? null :
                        <DoctorClinicsList data={this.props.data.clinics}
                                           doctor={this.props.data}/>}
                </div>
            </div>*/

            <article className="doctor__item">
							<div className="doctor__image">
                {this.props.ind === 'isDoctorPage' ? <IsPhotoUploadedOnThePage data={this.props.data}/> : <IsPhotoUploadedInTheList data={this.props.data}/>}
							</div>
							<div className="doctor__block">
                {this.props.ind === 'isDoctorPage' ? null :
                  <div className="doctor__title">
  									<h2 className="doctor__name">
  										<Link to={`/doctors/${this.props.data.doctor_id}`}>{this.props.data.firstName} {this.props.data.lastName}</Link>
  									</h2>
                    {this.props.data.reviewsNumber === 0 ? null :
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
    									</div>}
  								</div>}

                {this.props.ind === 'isDoctorPage' ? null :
                <div className="doctor__specs">{this.props.data.specialitiesInString}</div>}

								<p className="doctor__describe">{this.props.data.description}</p>
  							<div className="doctor__additional doctor__additional--experience">
  								<span>Esperiência</span>
  								<span className="doctor__additional-value">{new Date().getFullYear() - this.props.data.startedWorking} anos</span>
  							</div>
  							<div className="doctor__additional">
  								<span>Preço</span>
  								<span className="doctor__additional-value">{this.props.data.price != null && this.props.ind != 'isDoctorPage' ? this.props.data.price.toFixed(2) + ' €' :
                   this.props.data.price == null && this.props.ind!=='isDoctorPage' && this.props.data.clinics.length > 0 ? this.props.data.clinics[0].price.toFixed(2) + ' €' :
                   null}</span>
  							</div>

                {this.props.ind ==='isClinicPage' ? null :
                    <DoctorClinicsList data={this.props.data.clinics}
                                       doctor={this.props.data}/>}

								<button type="button" className="btn btn--center btn--small" onClick={this.handleSchedule}>
                  <Link to={`/schedule`} style={{textDecoration: 'none', color: 'white'}}>Marcar consulta</Link>
								</button>
							</div>
              {this.props.ind === 'isDoctorPage' ?
              <div style={{ width: '100%' }}>
                <section className="doctor__section">
                  <h3 className="doctor__header">Informação adicional</h3>
                  <ul className="doctor__extra-block">
                    <li className="doctor__extra-block-item">
                      <span className="doctor__extra-block-item-label">Serviços</span>
                      <ul className="doctor__extra-block-list">
                        <li className="doctor__extra-block-list-item">
                          {this.props.data.services}
                        </li>
                      </ul>
                    </li>
                    <li className="doctor__extra-block-item">
                      <span className="doctor__extra-block-item-label">Educação</span>
                      <ul className="doctor__extra-block-list">
                        <li className="doctor__extra-block-list-item">{this.props.data.education}</li>
                      </ul>
                    </li>
                  </ul>
                </section>
                <ReviewsList data={this.props.data.reviews}/>
                <SimilarDoctorsList data={this.props.data}/>
              </div> : null}
						</article>
        );
    }
});

module.exports = Doctor;
