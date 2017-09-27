var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;

import Doctor from './Doctor.js'
import ReviewsList from './Reviews.js'
import DiscountsList from './DiscountsList.js'
import SimilarClinicsList from './SimilarClinics.js'
import SpecialityList from './SpecialityList.js'
import {USER_PIC_PATH, GOOGLE_MAPS_API_KEY} from './env_variables.js'
import {setClinDocsCreator, searchTypeCreator} from './actions.js'

var ClinicMakeAppointment = React.createClass({
    render: function () {
      return (
        <button type="button" className="btn btn--center btn--small">
          <Link to={`/clinics/${this.props.data.clinic_id}`}>Marcar consulta</Link>
        </button>
      );
    }
});

var IsPhotoUploadedOnThePage = React.createClass({
  render: function() {
    return (
      this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
      <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.commercial_name} width="115" height="115"/>
    )
  }
});

var IsPhotoUploadedInTheList = React.createClass({
  render: function() {
    return(
      this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
      <Link to={`/clinics/${this.props.data.clinic_id}`}>
        <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.commercial_name} width="115" height="115"/>
      </Link>
    )
  }
});

var Clinic = React.createClass({

    render: function () {
        return (
          <article className="doctor__item">
						<div className="doctor__image doctor__image--clinic-image">
              {this.props.ind === 'isClinicPage' ? <IsPhotoUploadedOnThePage data={this.props.data}/> : <IsPhotoUploadedInTheList data={this.props.data}/>}
						</div>
						<div className="doctor__block">
              {this.props.ind === 'isClinicPage' ? null :
                <div className="doctor__title">
                  <h2 className="doctor__name">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}>{this.props.data.commercial_name}</Link>
                  </h2>
                  {this.props.data.reviewsNumber === 0 || this.props.data.reviewsNumber==undefined? null :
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
							<p className="doctor__describe">{this.props.data.description}</p>

							<div className="doctor__contacts">
								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Endereço</span>
									<span className="doctor__contacts-data">{this.props.data.address}</span>

									<input type="checkbox" id={this.props.data.clinic_id} className="show-input show-input--map"/>
									<label htmlFor={this.props.data.clinic_id} className="show-label show-label--map"></label>
									<div className="map">
										<iframe
                    src= {"https://www.google.com/maps/embed/v1/place?q="+encodeURIComponent(this.props.data.address)+"&key="+GOOGLE_MAPS_API_KEY}
                    width="540" height="450" allowFullScreen></iframe>
									</div>
								</div>

                                <div className="doctor__contacts-item">
                                    <span className="doctor__contacts-title">Telefone</span>
                                    <span className="doctor__contacts-data">{this.props.data.phone}</span>
                                </div>

								<div className="doctor__contacts-item">
									<span className="doctor__contacts-title">Horario</span>
									<span className="doctor__contacts-data">{this.props.data.schedule}</span>
								</div>
							</div>
              {this.props.ind ? null : <ClinicMakeAppointment data={this.props.data}/>}
						</div>
            {this.props.ind === 'isClinicPage' ?
              <div className="doctor__wrapper">
                <section className="doctor__section">
                  <ul className="doctor__tabs">
                    <li className={this.props.clinicTab === 'doctors' ? 'doctor__tabs-item doctor__tabs-item--active' : 'doctor__tabs-item'}
                        onClick={this.props.clinicTab !== 'doctors' ? this.props.clinicTabClick.bind(null, 'doctors') : ''}>
                      <a href="#doctors" className="doctor__tabs-link">
                        <span className="doctor__tabs-link-text">Médicos</span>
                      </a>
                    </li>
                    <li className={this.props.clinicTab === 'reviews' ? 'doctor__tabs-item doctor__tabs-item--active' : 'doctor__tabs-item'}
                        onClick={this.props.clinicTab !== 'reviews' ? this.props.clinicTabClick.bind(null, 'reviews') : ''}>
                      <a href="#reviews" className="doctor__tabs-link">
                        <span className="doctor__tabs-link-text">Avaliações</span>
                      </a>
                    </li>
                    <li className={this.props.clinicTab === 'discounts' ? 'doctor__tabs-item doctor__tabs-item--active' : 'doctor__tabs-item'}
                        onClick={this.props.clinicTab !== 'discounts' ? this.props.clinicTabClick.bind(null, 'discounts') : ''}>
                      <a href="#discounts" className="doctor__tabs-link">
                        <span className="doctor__tabs-link-text">Promoções</span>
                      </a>
                    </li>
                  </ul>
                  {this.props.clinicTab == 'doctors' ?
                    <ClinicDoctorsList {...this.props} dispatch = {this.props.dispatch}/> : this.props.clinicTab === 'reviews' ?
                    <ReviewsList data={this.props.data.reviews}/> :
                    <DiscountsList data={this.props.discountsResultList}/>}
                </section>
                <SimilarClinicsList data={this.props.data}/>
              </div> : null}
					</article>
        );
    }
});

var ClinicDoctorsList = React.createClass({

    componentDidMount: function () {
        this.loadDoctorsFromServer(this.props.data, this.state.specId)
    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.data.clinic_id !== this.props.data.clinic_id) {
            this.loadDoctorsFromServer(nextProps.data, this.state.specId)
        }
    },

    loadDoctorsFromServer: function (clinic, specId) {
        var newurl = '/api/doctorsbyclinic/' + clinic.clinic_id + '?speciality=' + specId;
        $.ajax({
            url: newurl,
            dataType: 'json',
            cache: false,
            success: (function (data) {
                this.props.dispatch(setClinDocsCreator(data))
            }).bind(this),
            error: (function (xhr, status, err) {
                console.error("Error in loadResultsFromServer, url is ", newurl, status, err.toString());
            }).bind(this)
        });
    },


    getInitialState: function () {
        return ({
            clinicTab: 'doctors',
            searchable: true
        })
    },

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    updateSpecValue (newValue) {
        this.loadDoctorsFromServer(this.props.data, newValue);
        this.setState({
            specId: newValue
        });
    },

    render: function () {
        var ind = 'isClinicPage';
        var docNodes = this.props.clindocs.map(function (doc) {
          return (
            <li key={doc.doctor_id}>
              <Doctor data={doc} ind={ind}></Doctor>
            </li>
          );
        });

        return (
          <div>
            <Select ref="stateSelect"
                    options={this.props.optionsSpec}
                    value={this.state.specId}
                    onChange={this.updateSpecValue}
                    searchable={this.state.searchable}
                    placeholder=""/>
            <ul className="doctor doctor--clinic-page">
              {docNodes}
            </ul>
          </div>

          /*<div className="persons">
            <div name="especialidade" id="especialidade">
              <Select ref="stateSelect"
                      options={this.props.optionsSpec}
                      optionRenderer={this.renderOption}
                      value={this.state.specId}
                      onChange={this.updateSpecValue}
                      valueRenderer={this.renderSpecValue}
                      searchable={this.state.searchable}
                      placeholder=""/>
            </div>
            {docNodes}
          </div>*/
        )
    }
});


module.exports = Clinic;
