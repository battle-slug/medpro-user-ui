var React = require('react');
var Link = require('react-router').Link;
import Calendar from './calendar.js'
import {mapStateToProps} from './mapstatetoprops.js'
var connect = require('react-redux').connect;
var Select = require('react-select');
var moment = require('moment');
import SpecialityList from './specialitylist.js'


var ClinicSelect = React.createClass({

    render: function () {
        if (this.props.data === undefined) return (null)
        else
            var clinicNodes = this.props.data.map(function (clinic) {
                return (
                    <div className="sb-item" key={clinic.value} data-value={clinic.value}>{clinic.label}</div>
                );
            });
        return (
            <div className="sb-items sb-close">
                {clinicNodes}
            </div>
        )
    }
});


var ScheduleContainer = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        clearable: React.PropTypes.bool
    },

    getInitialState: function () {
        return ({
            searchable: false,
            clearable: false,
            clinic: {},
            firstConsultation: true,
            similarSchedules: []
        })
    },

    mapForSelect: function (data) {

        function option(value, label, clin) {
            this.value = value;
            this.label = label;
            this.data = clin;
        }

        var clinic = {}
        var clinicsSelect = []
        for (var i = 0; i < data.length; i++) {
            var opt = new option(data[i].id.clinic_id, data[i].commercial_name, data[i]);
            clinicsSelect.push(opt);
            if (this.props.clinic !== undefined && this.props.clinic !== null && opt.value === this.props.clinic.clinic_id) {
                clinic = data[i]
            }
        }
        this.setState(
            {
                clinicsSelect: clinicsSelect,
                clinic_id: this.props.clinic == undefined || this.props.clinic == null ? {} : this.props.clinic.clinic_id,
                clinic: clinic
            }
        )

    },

    renderOption: function (option) {
        return <span style={{ color: '#add2af' }}>{option.label} </span>;
    },


    renderValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    updateValue (newValue) {
        console.log("New value is ", newValue)
        var clinic = {}
        for (var i = 0; i < this.state.clinicsSelect.length; i++) {
            if (this.state.clinicsSelect[i].value == newValue) {
                clinic = this.state.clinicsSelect[i].data
                break
            }
        }
        this.setState({
            clinic_id: newValue,
            clinic: clinic,
            day: undefined,
            hour: undefined,
            clinicWrong: false

        });
        console.log("Clinic is", clinic)
    },

    componentDidMount: function () {

        this.mapForSelect(this.props.doctor.clinics)
    },

    selectDate: function (day, hour) {
        this.setState({day: day, hour: hour})
    },

    loadSimilars: function (date) {

        $.ajax({
            url: "/api/alike/schedule?doctor=" + this.props.doctor.doctor_id + "&clinic=" + this.state.clinic_id + "&speciality=" + this.props.specialityId + "&date=" + date,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({similarSchedules: data})
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    selectDateOfBusy: function (day, hour) {
        var selectedDate = this.state.day.format("YYYY-MM-DD") + '-' + hour.start;
        this.loadSimilars(selectedDate)
    },

    onChangeName: function (event) {
        this.setState({name: event.target.value})
    },

    onChangePhone: function (event) {
        var value = event.target.value.trim();
        this.setState({phone: value})
    },

    onChangeAddress: function (event) {
        var value = event.target.value.trim();
        this.setState({address: value})
    },

    onChangeInsuraceNumber: function (event) {
        var value = event.target.value.trim();
        this.setState({insuraceNumber: value})
    },

    onChangeBirthDay: function (event) {
        var value = event.target.value.trim();
        this.setState({birthDay: value})
    },

    onChangeBirthMonth: function (event) {
        var value = event.target.value.trim();
        this.setState({birthMonth: value})
    },

    onChangeBirthYear: function (event) {
        var value = event.target.value.trim();
        this.setState({birthYear: value})
    },

    onChangeEmail: function (event) {
        var value = event.target.value.trim();
        this.setState({email: value})
    },

    onChangeConsulta: function (event) {
        event.target.id === 'subsequente' ? this.setState({firstConsultation: false}) : this.setState({firstConsultation: true})
    },

    onChangeObcervacoes: function (event) {
        var value = event.target.value.trim();
        this.setState({obcervacoes: value})
    },

    onChangeAgree: function (event) {
        this.setState({agreed: event.target.checked})
        console.log("Agreed:", event.target.checked)
    },

    onClickMarcar: function () {
        var date = moment([this.state.birthYear, this.state.birthMonth-1, this.state.birthDay]);
        if (!date.isValid() || date.isAfter(moment())) {
            this.setState({birthDateWrong: true})
        }
        else {
            this.setState({birthDateWrong: false})
        }
        if (this.state.name === undefined || this.state.name === '' || this.state.name === null) {
            this.setState({nameWrong: true})
        }
        else {
            this.setState({nameWrong: false})
        }
        if ( !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(this.state.phone)) {
            this.setState({phoneWrong: true})
        }
        else {
            this.setState({phoneWrong: false})
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.email)) {
            this.setState({emailWrong: true})
        }
        else {
            this.setState({emailWrong: false})
        }
        if (this.state.day === undefined) {
            this.setState({dateWrong: true})
        }
        else {
            this.setState({dateWrong: false})
        }
        if (this.state.clinic_id === undefined  || this.state.clinic_id === null) {
            this.setState({clinicWrong: true})
        }
        else {
            this.setState({clinicWrong: false})
        }
    },

    render: function () {
        console.log("THIS CLINIC_ID", this.state.clinic_id);

        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };

        return (
            <div id="div_marcar_consulta" className="brd">
                <div className="header">
                    <div className="comment">* campos obrigatorios</div>
                    <div className="title">Marcar consulta</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div className="identificacao">
                    <h2><b>1. Identificação</b> pessoal e contactos</h2>

                    <div className="container">
                        <div className="column1">
                            <div><label htmlFor="nome" style={this.state.nameWrong?redText:{}}>Nome completo
                                *</label><input type="text" name="nome"
                                                id="nome"
                                                onChange={this.onChangeName}
                                                style={this.state.nameWrong?redBorder:{}}></input>
                            </div>
                            
                            <div><label htmlFor="marada">Marada</label><input type="text" name="marada"
                                                                              id="marada"
                                                                              onChange={this.onChangeAddress}></input>
                            </div>
                            <div><label htmlFor="numero">Numero utente<br/>de saúde *</label><input type="text"
                                                                                                    name="numero"
                                                                                                    id="numero"
                                                                                                    onChange={this.onChangeInsuraceNumber}></input>
                            </div>
                        </div>
                        <div className="column2">
                            <div><label htmlFor="data" style={this.state.birthDateWrong?redText:{}}>Data
                                nascimento</label>

                                <div><input type="text" name="day" placeholder="Dia" onChange={this.onChangeBirthDay}
                                            style={this.state.birthDateWrong?redBorder:{}}/>-<input
                                    type="text"
                                    name="month"
                                    placeholder="Mes" onChange={this.onChangeBirthMonth}
                                    style={this.state.birthDateWrong?redBorder:{}}></input>-<input
                                    type="text" name="year" placeholder="Ano" onChange={this.onChangeBirthYear}
                                    style={this.state.birthDateWrong?redBorder:{}}></input>
                                </div>
                            </div>
                            <div><label htmlFor="phone" style={this.state.phoneWrong?redText:{}}>Contacto telefónico
                                *</label><input type="text" name="phone"
                                                id="phone"
                                                onChange={this.onChangePhone}
                                                style={this.state.phoneWrong?redBorder:{}}></input>
                            </div>
                            <div><label htmlFor="email" style={this.state.emailWrong?redText:{}}>E-mail *</label><input
                                type="text" name="email"
                                id="email"
                                onChange={this.onChangeEmail} style={this.state.emailWrong?redBorder:{}}></input>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="pedido">
                    <h2><b>2. Pedido de marcação</b> (consulta, exame)</h2>

                    <div className="container">
                        <div className="column1">
                            <div><label></label>

                                <div>
                                    <input type="radio" name="radio1" id="consulta1" defaultChecked
                                           onChange={this.onChangeConsulta}></input><label htmlFor="consulta1">1º
                                    consulta</label>
                                    <input type="radio" name="radio1" id="subsequente"
                                           onChange={this.onChangeConsulta}></input><label
                                    htmlFor="subsequente">Subsequente</label>
                                </div>
                            </div>
                            <div><label>Especialidade *</label>

                                <div className="especialidade">{this.props.specName}</div>
                            </div>
                            <div><label htmlFor="marada">Clinica *</label>

                                <div>
                                    <Select ref="stateSelect"
                                            options={this.state.clinicsSelect}
                                            optionRenderer={this.renderOption}
                                            value={this.state.clinic_id}
                                            onChange={this.updateValue}
                                            valueRenderer={this.renderValue}
                                            searchable={this.state.searchable}
                                            clearable={this.state.clearable}
                                            placeholder="Choose clinic to see schedule"/>
                                </div>
                            </div>
                            <div><label>PREÇO por consulta</label>

                                <div
                                    className="price">{this.state.clinic.price == undefined ? null : this.state.clinic.price.toFixed(2) + ' €'}</div>
                            </div>
                            <div><label htmlFor="numero">Obcervações</label><textarea
                                onChange={this.onChangeObcervacoes}></textarea></div>
                            <div><label htmlFor="numero">Seguro / Subsistema</label><input type="text" name="numero"
                                                                                           id="numero"></input></div>
                            <div><label htmlFor="numero">Numero de cartão</label><input type="text" name="numero"
                                                                                        id="numero"></input></div>
                        </div>
                        <div className="column2">
                            <Calendar selectDate={this.selectDate} selectDateOfBusy={this.selectDateOfBusy}
                                      doctor_id={this.props.doctor.doctor_id} clinic_id={this.state.clinic_id}
                                      selected={moment().startOf("day")}/>
                        </div>

                    </div>
                    <h3><b>MEDPro oferece consulta vasia em outras clínicas</b> (verificar se você quer escolher uma
                        clínica)</h3>

                    <div className="clinica-container">
                        <div className="row">
                            <div><input type="radio" name="clinica" id="c1" defaultChecked/><label htmlFor="c1">Clínica
                                1 -
                                Especialidade - Médico</label></div>
                            <div>consulta vasia na sua data e horário escolhido</div>
                        </div>
                        <div className="row">
                            <div><input type="radio" name="clinica" id="c2"/><label htmlFor="c2">Clínica 1 -
                                Especialidade -
                                Médico</label></div>
                            <div>consulta vasia na sua data e horário escolhido</div>
                        </div>
                        <div className="row">
                            <div><input type="radio" name="clinica" id="c3"/><label htmlFor="c3">Clínica 1 -
                                Especialidade -
                                Médico</label></div>
                            <div>consulta vasia na sua data e horário escolhido</div>
                        </div>
                        <div className="row">
                            <div><input type="radio" name="clinica" id="c4"/><label htmlFor="c4">Clínica 1 -
                                Especialidade -
                                Médico</label></div>
                            <div>consulta vasia na sua data e horário escolhido</div>
                        </div>
                    </div>
                </div>
                <div className="confirmacao">
                    <h2><b>3. Confirmação</b> e outros informações</h2>

                    <h3><b>A sua escolha é</b></h3>

                    <div className="person">
                        <Link to={`/doctors/${this.props.doctor.doctor_id}`}><img
                            src={'/resources/pics/' + this.props.doctor.image + '.png'}/></Link>

                        <div>
                            <div className="name"><Link
                                to={`/doctors/${this.props.doctor.doctor_id}`}>{this.props.doctor.firstName} {this.props.doctor.lastName}</Link>
                            </div>
                            <div className="specs">{this.props.specName}</div>
                            <div className="price">Preço por consulta</div>
                            <div className="price">
                                <span>{this.state.clinic.price == undefined ? null : this.state.clinic.price.toFixed(2) + ' €'}</span>
                            </div>
                        </div>
                        <div className="additional">
                            <div>
                                <div style={this.state.clinicWrong?redText:{}}>Clinica</div>
                                <div style={this.state.clinicWrong?redText:{}}>{this.state.clinic.commercial_name}</div>
                            </div>
                            <div>
                                <div style={this.state.clinicWrong?redText:{}}>Address</div>
                                <div style={this.state.clinicWrong?redText:{}}>{this.state.clinic.address}</div>
                            </div>
                            <div>
                                <div style={this.state.dateWrong?redText:{}}>Hora escolhida</div>
                                <div
                                    style={this.state.dateWrong?redText:{}}>{this.state.day == undefined ? "Date not selected" : this.state.day.format('MMMM Do YYYY') + ', ' + this.state.hour}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="agree">
                    <div><input type="checkbox" id="agr" onChange={this.onChangeAgree}></input><label htmlFor="agr">Li e
                        aceito os <Link to="#">termos
                            e
                            condições</Link> do MedPRO</label></div>
                    {this.state.agreed ? <button onClick={this.onClickMarcar}>Confirmar marcação</button> : null}
                </div>
            </div>
        )
    }
});

var Schedule = connect(mapStateToProps)(ScheduleContainer);


module.exports = Schedule;