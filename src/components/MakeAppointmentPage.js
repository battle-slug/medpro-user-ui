var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
var Select = require('react-select');
var moment = require('moment');

import Header from './Header.js'
import Calendar from './Calendar.js'
import Footer from './Footer.js'
import SpecialityList from './SpecialityList.js'
import {mapStateToProps} from './mapstatetoprops.js'

var SimilarClinics = React.createClass({
    render: function () {
        var selectSimilar = this.props.selectSimilar;
        var selectUseMain = this.props.selectUseMain;
        var similarNodes = this.props.data.map(function (similarSchedule) {
            return (
              <li className="suggestion__item" key={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}>
                <input type="radio" name="offer-clinics" id={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}
                       onClick={selectSimilar.bind(null, similarSchedule)}/>
                <label htmlFor={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}>
                  <a href="#" className="suggestion__clinic" target="_blank">{similarSchedule.clinic.commercial_name}</a>
                  <a href="#" className="suggestion__doctor" target="_blank">{similarSchedule.doctor.firstName} {similarSchedule.doctor.lastName}</a>
                </label>
                <div className="suggestion__info">
                  <span className="suggestion__date">{moment.utc(similarSchedule.freeDate).format("dddd, MMMM Do YYYY, hh:mm")}</span>
                </div>
              </li>

              /*<div className="row"
                   key={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}>
                  <div><input type="radio" name="clinica"
                              id={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}
                              onClick={selectSimilar.bind(null, similarSchedule)}/><label
                      htmlFor={similarSchedule.clinic.id.clinic_id + '_' + similarSchedule.clinic.id.doctor_id}>{similarSchedule.clinic.commercial_name}
                      -
                      {similarSchedule.specialityName} -
                      {similarSchedule.doctor.firstName} {similarSchedule.doctor.lastName},
                      price: {similarSchedule.clinic.price.toFixed(2) + ' €'}</label></div>
                  <div>{moment.utc(similarSchedule.freeDate).format("dddd, MMMM Do YYYY, hh:mm")}</div>
              </div>*/
            );
        });
        return (
          <section className="suggestion">
            <div className="suggestion__title">MEDPro oferece consulta vasia em outras clínicas</div>
            <ul className="suggestion__block">
              {similarNodes}
            </ul>
          </section>

          /*<div className="clinica-container">
            <div className="row">
                <div><input type="radio" name="clinica"
                            id='useMain' defaultChecked onClick={selectUseMain}/><label
                    htmlFor='useMain'>Choose another date and time for current doctor</label></div>
                <div></div>
            </div>
              {similarNodes}
            </div>*/
          )
    }
});

var MakeAppointmentContainer = React.createClass({

    propTypes: {
        label: React.PropTypes.string, searchable: React.PropTypes.bool,
        clearable: React.PropTypes.bool
    },

    getInitialState: function () {
        return ({
            searchable: false, clearable: false, clinic: {}, firstConsultation: true,
            similarSchedules: [], specName: this.props.specName, doctor: this.props.doctor,
            wrongFields: {}, scheduleFields: {
                doctorId: this.props.doctor.doctor_id, patient: {}
            }, agreed: false,
            optionsIns:[]
        })
    },

    getInsuranceCompanies: function (clinicId) {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        $.ajax({
            url: "/api/inscompanies?clinicId="+clinicId,
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                var options = [];
                for (var i = 0; i < data.length; i++) {
                    options.push(new option(data[i].id, data[i].name))
                };
                this.setState({optionsIns: options});
            }.bind(this), error: function (xhr, status, err) {
                console.error(xhr, status, err);
            }.bind(this)
        });
    },

    mapForSelect: function (data) {

        function option(value, label, clin) {
            this.value = value;
            this.label = label;
            this.data = clin;
        }

        var clinic = {};
        var clinicsSelect = [];
        for (var i = 0; i < data.length; i++) {
            var opt = new option(data[i].id.clinic_id, data[i].commercial_name, data[i]);
            clinicsSelect.push(opt);
            if (this.props.clinic !== undefined && this.props.clinic !== null && opt.value
                === this.props.clinic.clinic_id) {
                clinic = data[i]
            }
        }

        this.setState({
            clinicsSelect: clinicsSelect,
            clinic_id: this.props.clinic == undefined || this.props.clinic == null ? {} :
                this.props.clinic.clinic_id, clinic: clinic, price: clinic.price

        })

    },

    renderOption: function (option) {
        return <span style={{ color: '#add2af' }}>{option.label} </span>;
    },

    renderValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },

    updateClinicValue (newValue) {
        this.getInsuranceCompanies(newValue);
        var clinic = {};
        for (var i = 0; i < this.state.clinicsSelect.length; i++) {
            if (this.state.clinicsSelect[i].value == newValue) {
                clinic = this.state.clinicsSelect[i].data;
                break;
            }
        }
        var tempFields = JSON.parse(JSON.stringify(this.state.scheduleFields));
        tempFields.clinicId = newValue;
        this.setState({
            clinic_id: newValue, clinic: clinic, dateTime: undefined, hour: undefined,
            specName: this.props.specName, clinicWrong: false, scheduleFields: tempFields
        });

    },

    componentDidMount: function () {
        this.mapForSelect(this.props.doctor.clinics)
    },

    selectSimilar: function (similarSchedule) {
        var tempData = (JSON.parse(JSON.stringify(this.state.scheduleFields)));
        tempData.startTime = moment.utc(similarSchedule.freeDate);
        tempData.endTime = moment.utc(similarSchedule.endDate);
        tempData.clinicId=similarSchedule.clinic.clinic_id;
        tempData.doctorId=similarSchedule.doctor.doctor_id;
        this.setState({scheduleFields: tempData});

    },

    selectUseMain: function () {
        var tempData = (JSON.parse(JSON.stringify(this.state.scheduleFields)));
        tempData.startTime = undefined;
        tempData.endTime = undefined;
        tempData.clinicId=this.state.clinic_id;
        tempData.doctorId=this.props.doctor.doctor_id;
        this.setState({
            doctor: this.props.doctor,
            specName: this.props.specName,
            scheduleFields:tempData
        })
    },

    selectDate: function (startTime, endTime) {
        var tempFields = JSON.parse(JSON.stringify(this.state.scheduleFields));
        tempFields.startTime = startTime;
        tempFields.endTime = endTime;
        this.setState({scheduleFields: tempFields})
    },

    loadSimilars: function (date) {

        $.ajax({
            url: "/api/alike/schedule?doctor=" + this.props.doctor.doctor_id + "&clinic="
            + this.state.clinic_id + "&speciality=" + this.props.specialityId + "&date=" + date,
            dataType: 'json', cache: false, success: function (data) {
                this.setState({similarSchedules: data})
            }.bind(this), error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    onChangeAgree: function (event) {
        /*console.log('this state onChangeAgree', this.state);*/
        this.setState({agreed: event.target.checked});
        /*console.log("Agreed:", event.target.checked)*/
    },

    //_________________________________________________________________________________________

    dispatchFields: function (fieldName, wrong, value) {
        /*console.log('dispatchFields', fieldName, wrong, value);*/
        var startTime = this.state.scheduleFields.startTime;
        var endTime = this.state.scheduleFields.endTime;
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempFields = JSON.parse(JSON.stringify(this.state.scheduleFields));
        tempFields.startTime=startTime;
        tempFields.endTime=endTime;
        var fieldNames = fieldName.split('.');

        if (fieldNames.length > 1) {
            tempFields[fieldNames[0]][fieldNames[1]] = value;
        }
        else {

            tempFields[fieldName] = value;
        }
        tempWrongFields[fieldName] = wrong;

        this.setState({
            scheduleFields: tempFields, wrongFields: tempWrongFields
        })
    },


    addFieldToComponentState: function(fieldName, rule, event) {
        var value = event.target.value;
        switch (rule) {

            case 'notNull':
                if (!value) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'insuranceNumber':

                if (!/^[0-9]{9,9}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'phone':

                if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'email':

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'date':
                var m = moment.utc(value, "DD/MM/YYYY", true);
                if (!m.isValid() || m.isAfter(moment.utc())) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'boolean':

                switch (fieldName) {

                    case 'firstConsultation':
                        this.dispatchFields('firstConsultation', false, true);
                        break;
                    case 'notFirstConsultation':
                        this.dispatchFields('firstConsultation', false, false);
                        break;
                }
                break;

            default:
                this.dispatchFields(fieldName, false, value);
                break;
        }
    },

    checkBeforeSave: function () {

        var tempFieldsState = (JSON.parse(JSON.stringify(this.state.wrongFields)));

        for (var key in tempFieldsState) {

            if (tempFieldsState[key]) {

                return false;
            }
        }
        return true;
    },

    /*
     Converting pure text date to the full date format suitable for deserialization on backend.
     */
    addBirthDateOnSave: function (birthDate) {
        return moment.utc(birthDate, "DD/MM/YYYY", true).toDate();
    },

    prepareForSaving: function (data) {
        /*console.log('prepareForSaving', data);*/
        data.patient.birthDate = this.addBirthDateOnSave(data.patient.birthDate);
        //if (this.props.currentAppointmentId === this.props.editAppointmentFlag) {
        //    data.created = undefined;
        //    if (data.startTime == this.props.editAppointmentTempFields.startTime) {
        //        data.startTime = moment.utc(data.startTime).toDate();
        //        data.endTime = moment.utc(data.endTime).toDate();
        //    }
        //    else {
        //        data.startTime = moment.utc(data.startTime, "YYYY-MM-DD-HH:mm Z").toDate();
        //        data.endTime = moment.utc(data.endTime, "YYYY-MM-DD-HH:mm Z").toDate();
        //    }
        //}

        return data;
    },

    // Handler function for both Insurance Company select and Doctor Profile select.
    onChangeSelect (fieldName, value) {
        var startTime = this.state.scheduleFields.startTime;
        var endTime = this.state.scheduleFields.endTime;
        var tempData = (JSON.parse(JSON.stringify(this.state.scheduleFields)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempData.startTime=startTime;
        tempData.endTime=endTime;
        tempData[fieldName] = value;
        /*console.log('onChangeSelect', '|' + value + '|', fieldName);*/
        if (value === undefined || value === null || value === '' || value.length === 0) {

            /*console.log('onChangeSelect value empty');*/
            tempWrongFields[fieldName] = true;

            this.setState({
                wrongFields: tempWrongFields
            });

        }
        else {
            /*console.log('onChangeSelect value not empty');*/
            tempWrongFields[fieldName] = false;
            this.setState({
                wrongFields: tempWrongFields,
                scheduleFields: tempData
            });
        }

    },

    handleSaveButtonClick: function (event) {

        event.preventDefault();

        if (!this.checkBeforeSave()) {
            //showError('Please check entered data');
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Error, please check entered data"]
            });
            return;
        }

        //var el = document.getElementById("spinner");
        //el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/schedule_appointment", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST',
            data: JSON.stringify(this.prepareForSaving(JSON.parse(JSON.stringify(this.state.scheduleFields)))),
            cache: false, success: function (data) {
                //el.classList.add("invisible");
                //showSuccess('Appointment saved successfully');
            }.bind(this), error: function (xhr, status, err) {
                //el.classList.add("invisible");
                switch (err.toString) {
                    case 'Forbidden':
                        //showError("Please login first");
                        break;
                    default:
                    //showError("Error saving appointment");
                }
            }.bind(this)
        });
    },

    render: function () {
        /*console.log('this.state', this.state);*/
        console.log('insurance company', this.state.scheduleFields.insuranceCompanyId);
        return (
          <div className="container container--user">
            <Header/>
            <section className="main">
              <form className="form form--make-appointment">
                <h1 className="form__title">Marcar consulta</h1>
                <a className="cancel">
                  <i className="fa fa-close" aria-hidden="true"></i>
                  <span>Fechar forma e acabar mudanças</span>
                </a>
                <fieldset>
        					<legend className="form__header">
        						<span>Identificação&nbsp;<span className="form__header--lower">pessoal e contactos</span></span>
        					</legend>

        					<div className={this.state.wrongFields['patient.name'] ? "form__item invalid-input" : "form__item"}>
        						<label htmlFor="name">Nome completo<sup>*</sup></label>
        						<input type="text" id="name" name="name" placeholder="Write your name and surname"
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.name', 'notNull')}/>
        					</div>

        					<div className={this.state.wrongFields['patient.email'] ? "form__item invalid-input" : "form__item"}>
        						<label htmlFor="email">Email<sup>*</sup></label>
        						<input type="text" id="email" name="email" placeholder="name@example.com"
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.email', 'email')}/>
        					</div>

        					<div className={this.state.wrongFields['patient.phone'] ? "form__item invalid-input" : "form__item"}>
        						<label htmlFor="phone">Contacto telefónico<sup>*</sup></label>
        						<input type="text" id="phone" name="phone" placeholder="+XXX X XXX XXXX"
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.phone', 'phone')}/>
        					</div>

        					<div className="form__item">
        						<label htmlFor="nif">NIF<sup>*</sup></label>
        						<input type="text" id="nif" name="nif" placeholder="XXXXXXXXX"/>
        					</div>

        					<div className="form__item">
        						<label htmlFor="patient-card-number">Numero de cartão</label>
        						<input type="text" id="patient-card-number" name="patient-card-number" placeholder="Write your card number"/>
        					</div>

        					<div className={this.state.wrongFields['patient.insuranceNumber'] ? "form__item invalid-input" : "form__item"}>
        						<label htmlFor="insurance-number">Numero utente
        							<br/>de saúde<sup>*</sup>
        						</label>
        						<input type="text" id="insurance-number" name="insurance-number" placeholder="Write your I don't know how to translate"
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.insuranceNumber', 'insuranceNumber')}/>
        					</div>
        				</fieldset>

                <fieldset>
        					<legend className="form__header">
        						<span>Pedido de marcação&nbsp;<span className="form__header--lower">(consulta, exame)</span></span>
        					</legend>

        					<div className="form__item">
        						<span className="form__label"></span>
        						<div className="form__options form__options--radio">
        							<div className="form__item">
        								<input type="radio" id="first-consult" name="appointment-form-radio" defaultChecked
                                            onChange={this.addFieldToComponentState.bind(null, 'firstConsultation', 'boolean')}/>
        								<label htmlFor="first-consult">1º consulta</label>
        							</div>
        							<div className="form__item">
        								<input type="radio" id="not-first-consult" name="appointment-form-radio"
                                            onChange={this.addFieldToComponentState.bind(null, 'notFirstConsultation', 'boolean')}/>
        								<label htmlFor="not-first-consult">Subsequente</label>
        							</div>
        						</div>
        					</div>

        					<div className="form__item">
        						<span className="form__label">Nome do médico</span>
        						<span className="form__value">{this.props.doctor.firstName} {this.props.doctor.lastName}</span>
        					</div>

        					<div className="form__item">
        						<span className="form__label">Especialidade</span>
        						<span className="form__value">{this.props.doctor.specialitiesInString}</span>
        					</div>

        					<div className="form__item">
        						<label>Clinica</label>
                    <Select ref="stateSelect"
                            options={this.state.clinicsSelect}
                            optionRenderer={this.renderOption}
                            value={this.state.clinic_id}
                            onChange={this.updateClinicValue}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            clearable={this.state.clearable}
                            placeholder="Choose clinic to see schedule"/>
        					</div>

                  <div className="form__item">
        						<label htmlFor="8">Seguro / Subsistema</label>
                    <Select ref="stateSelect"
                            options={this.state.optionsIns}
                            optionRenderer={this.renderOption}
                            value={this.state.scheduleFields.insuranceCompanyId}
                            onChange={this.onChangeSelect.bind(this, 'insuranceCompanyId')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="Choose your insurance company"/>
        					</div>

        					<div className="form__item">
        						<span className="form__label">Preço por consulta</span>
        						<span className="form__value">{this.state.clinic.price == undefined ? null :
                    this.state.clinic.price.toFixed(2) + ' €'}</span>
        					</div>

        					<div className="form__item">
        						<label htmlFor="comment">Obcervações</label>
        						<textarea id="comment" placeholder="Write your comment here"
                              onChange={this.addFieldToComponentState.bind(null, 'comments', 'notNull')}></textarea>
        					</div>

                  <Calendar selectDate={this.selectDate}
                            loadSimilars={this.loadSimilars}
                            doctor_id={this.props.doctor.doctor_id}
                            clinic_id={this.state.clinic_id}
                            selected={moment.utc().startOf("day")}/>

                  <SimilarClinics selectSimilar={this.selectSimilar}
                                  selectUseMain={this.selectUseMain}
                                  data={this.state.similarSchedules}/>
			        	</fieldset>

                <fieldset>
        					<legend className="form__header">
        						<span>Confirmação</span>
        						<span className="form__header--lower">e outros informações</span>
        					</legend>
        					<section className="doctor doctor--user doctor--user-rating">
        						<article className="doctor__item">

        							<div className="doctor__image">
                        <Link to={`/doctors/${this.state.doctor.doctor_id}`}>
                          <img src={'/resources/pics/' + this.state.doctor.image + '.png'} alt="Doctor's name" width="115" height="115"/>
                        </Link>
        							</div>
        							<div className="doctor__block">

        								<div className="doctor__data">
        									<h2 className="doctor__name">
                            <Link to={`/doctors/${this.state.doctor.doctor_id}`}>
                              <span>{this.state.doctor.firstName} {this.state.doctor.lastName}</span>
                            </Link>
        									</h2>
        									<div className="doctor__specs">
        										<span>{this.props.doctor.specialitiesInString}</span>
        									</div>
        								</div>

        								<div className="doctor__contacts">
        									<div className="doctor__contacts-item">
        										<span className="doctor__contacts-title">Clinica</span>
        										<span className="doctor__contacts-data">
                              {this.state.similarClinic === undefined ?
                               this.state.clinic.commercial_name :
                               this.state.similarClinic.commercial_name}
                            </span>
        									</div>
                          <div className="doctor__contacts-item">
        										<span className="doctor__contacts-title">Address</span>
        										<span className="doctor__contacts-data">
                              {this.state.similarClinic === undefined ?
                               this.state.clinic.address :
                               this.state.similarClinic.address}
                            </span>
        									</div>
        									<div className="doctor__contacts-item">
        										<span className="doctor__contacts-title">Data e hora escolhida</span>
        										<span className="doctor__contacts-data">
                              {this.state.scheduleFields.startTime === undefined ? "Date not selected" :
                               this.state.scheduleFields.startTime.format('MMMM Do YYYY, HH:mm')}
                            </span>
        									</div>
        									<div className="doctor__contacts-item">
        										<span className="doctor__contacts-title">Preço por consulta</span>
        										<span className="doctor__contacts-data">
                              {this.state.similarClinic !== undefined ?
                               this.state.similarClinic.price.toFixed(2) + ' €' :
                               this.state.clinic.price == undefined ? null :
                               this.state.clinic.price.toFixed(2) + ' €'}
                            </span>
        									</div>
        								</div>
        							</div>
        						</article>
        					</section>
        				</fieldset>

                <div className="form__item form__item--terms-checkbox">
    							<input type="checkbox" id="terms" name="terms-agree" onChange={this.onChangeAgree}/>
    							<label htmlFor="terms">
    								<span>
    									Li e aceito os <a href="">termos e condições</a> do MedPRO
    								</span>
    							</label>
    						</div>

                {this.state.agreed ?
                <button className="btn form__btn" onClick={this.handleSaveButtonClick}>
        					<span>Marcar</span>
        				</button> : null}

              </form>
            </section>
            <Footer/>
          </div>


            /*<div id="div_marcar_consulta" className="brd">
                <div className="header">
                    <div className="comment">* campos obrigatorios</div>
                    <div className="title">Marcar consulta</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div className="identificacao">
                    <h2><b>1. Identificação</b> pessoal e contactos</h2>

                    <div className="container">
                        <div className="column1">
                            /*<div><label htmlFor="nome">Nome completo
                                *</label><input type="text" name="nome"
                                                id="nome"
                                                onChange={this.addFieldToComponentState.bind(null, 'patient.name', 'notNull')}
                                                style={this.state.wrongFields['patient.name']?redBorder:{}}></input>
                            </div>*/

                            /*<div><label htmlFor="marada">Marada</label><input type="text"
                                                                              name="marada"
                                                                              style={this.state.wrongFields['patient.address']?redBorder:{}}
                                                                              id="marada"
                                                                              onChange={this.addFieldToComponentState.bind(null, 'patient.address', 'notNull')}></input>
                            </div>*/

                            /*<div><label htmlFor="numero">Numero utente<br/>de saúde *</label>
                                <input type="text" name="numero" id="numero"
                                       style={this.state.wrongFields['patient.insuranceNumber']?redBorder:{}}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.insuranceNumber', 'insuranceNumber')}></input>
                            </div>
                        </div>
                        <div className="column2">
                            /*<div><label htmlFor="data">Data
                                nascimento</label>

                                <div><input type="text" placeholder="DD/MM/YYYY"
                                            onChange={this.addFieldToComponentState.bind(null, 'patient.birthDate', 'date')}
                                            style={this.state.wrongFields['patient.birthDate']?redBorder:{}}/>
                                </div>
                            </div>*/
                            /*<div><label htmlFor="phone">Contacto telefónico
                                *</label><input type="text" name="phone"
                                                id="phone"
                                                onChange={this.addFieldToComponentState.bind(null, 'patient.phone', 'phone')}
                                                style={this.state.wrongFields['patient.phone']?redBorder:{}}></input>
                            </div>*/
                            /*<div><label htmlFor="email">E-mail *</label><input
                                type="text" name="email"
                                id="email"
                                onChange={this.addFieldToComponentState.bind(null, 'patient.email', 'email')}
                                style={this.state.wrongFields['patient.email']?redBorder:{}}></input>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="pedido">
                    <h2><b>2. Pedido de marcação</b> (consulta, exame)</h2>

                    <div className="container">
                        <div className="column1">
                            <div><label></label>

                                /*<div>
                                    <input type="radio" name="radio1" id="consulta1" defaultChecked
                                           onChange={this.addFieldToComponentState.bind(null, 'firstConsultation', 'boolean')}></input><label
                                    htmlFor="consulta1">1º
                                    consulta</label>
                                    <input type="radio" name="radio1" id="subsequente"
                                           onChange={this.addFieldToComponentState.bind(null, 'notFirstConsultation', 'boolean')}></input><label
                                    htmlFor="subsequente">Subsequente</label>
                                </div>
                            </div>
                            /*<div><label>Especialidade *</label>

                                <div className="especialidade">{this.props.specName}</div>
                            </div>*/
                            /*<div><label htmlFor="marada">Clinica *</label>

                                <div>
                                    <Select ref="stateSelect"
                                            options={this.state.clinicsSelect}
                                            optionRenderer={this.renderOption}
                                            value={this.state.clinic_id}
                                            onChange={this.updateClinicValue}
                                            valueRenderer={this.renderValue}
                                            searchable={this.state.searchable}
                                            clearable={this.state.clearable}
                                            placeholder="Choose clinic to see schedule"/>
                                </div>
                            </div>
                            <div><label>PREÇO por consulta</label>

                                <div
                                    className="price">{this.state.clinic.price == undefined ? null :
                                this.state.clinic.price.toFixed(2) + ' €'}</div>
                            </div>
                            <div><label htmlFor="numero">Obcervações</label><textarea
                                onChange={this.addFieldToComponentState.bind(null, 'comments', 'notNull')}></textarea>
                            </div>
                            /*<div><label htmlFor="numero">Seguro / Subsistema</label>
                                <Select ref="stateSelect"
                                        options={this.state.optionsIns}
                                        optionRenderer={this.renderOption}
                                        value={this.state.scheduleFields.insuranceCompanyId}
                                        onChange={this.onChangeSelect.bind(this, 'insuranceCompanyId')}
                                        valueRenderer={this.renderValue}
                                        searchable={this.state.searchable}
                                        placeholder="Seguro subsistema"/>
                            </div>
                            <div><label htmlFor="numero">Numero de cartão</label>
                                <input type="text" name="numero" id="numero"></input>
                            </div>
                        </div>
                        <div className="column2">
                            <Calendar selectDate={this.selectDate}
                                      loadSimilars={this.loadSimilars}
                                      doctor_id={this.props.doctor.doctor_id}
                                      clinic_id={this.state.clinic_id}
                                      selected={moment.utc().startOf("day")}/>
                        </div>

                    </div>
                    <h3><b>MEDPro oferece consulta vasia em outras clínicas</b> (verificar se você
                        quer escolher uma
                        clínica)</h3>

                    <SimilarClinics selectSimilar={this.selectSimilar}
                                    selectUseMain={this.selectUseMain}
                                    data={this.state.similarSchedules}/>
                </div>

                <div className="confirmacao">
                    <h2><b>3. Confirmação</b> e outros informações</h2>

                    <h3><b>A sua escolha é</b></h3>

                    <div className="person">
                        <Link to={`/doctors/${this.state.doctor.doctor_id}`}><img
                            src={'/resources/pics/' + this.state.doctor.image + '.png'}
                            className="photo_circular"/></Link>

                        <div>
                            <div className="name"><Link
                                to={`/doctors/${this.state.doctor.doctor_id}`}>{this.state.doctor.firstName} {this.state.doctor.lastName}</Link>
                            </div>
                            <div className="specs">{this.state.specName}</div>
                            <div className="price">Preço por consulta</div>
                            <div className="price">
                                <span>{this.state.similarClinic !== undefined ?
                                this.state.similarClinic.price.toFixed(2) + ' €' :
                                    this.state.clinic.price == undefined ? null :
                                    this.state.clinic.price.toFixed(2) + ' €'}</span>
                            </div>
                        </div>
                        <div className="additional">
                            <div>
                                <div>Clinica</div>
                                <div>{this.state.similarClinic === undefined ?
                                    this.state.clinic.commercial_name :
                                    this.state.similarClinic.commercial_name}</div>
                            </div>
                            <div>
                                <div>Address</div>
                                <div>{this.state.similarClinic === undefined ?
                                    this.state.clinic.address :
                                    this.state.similarClinic.address}</div>
                            </div>
                            <div>
                                <div>Hora escolhida</div>
                                <div>{
                                    this.state.scheduleFields.startTime === undefined ? "Date not selected" :
                                        this.state.scheduleFields.startTime.format('MMMM Do YYYY, HH:mm')}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="agree">
                    <div><input type="checkbox" id="agr"
                                onChange={this.onChangeAgree}></input><label htmlFor="agr">Li
                        e
                        aceito os <Link to="#">termos
                            e
                            condições</Link> do MedPRO</label></div>
                    {this.state.agreed ?
                        <button onClick={this.handleSaveButtonClick}>Confirmar marcação</button> :
                        null}
                </div>
            </div>*/
        )
    }
});

MakeAppointmentContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var MakeAppointmentPage = connect(mapStateToProps)(MakeAppointmentContainer);

module.exports = MakeAppointmentPage;
