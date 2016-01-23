var React = require('react');
var Link = require('react-router').Link;
import Calendar from './calendar.js'
import {mapStateToProps} from './mapstatetoprops.js'
var connect = require('react-redux').connect;
var Select = require('react-select');
var moment = require('moment');
import SpecialityList from './specialitylist.js'

var ScheduleContainer = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        clearable: React.PropTypes.bool
    },

    getInitialState: function () {
        return ({
            searchable: true,
            clearable: false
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
                clinic_id: this.props.clinic == undefined || this.props.clinic == null ?{}: this.props.clinic.clinic_id,
                clinic: clinic
            }
        )

    },

    renderOption: function (option) {
        return <span style={{ color: option.color }}>{option.label} </span>;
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
            clinic: clinic

        });
        console.log("Clinic is", clinic)
    },

    componentDidMount: function () {

        this.mapForSelect(this.props.doctor.clinics)
    },

    render: function () {
        return (
            <div id="registration-panel">
                <h1 className="center">Marcar consulta</h1>

                <div className="border-bottom">
                    <h1>Identificação pessoal e contactos</h1>

                    <div className="half">
                        <label htmlFor="form[name]">Nome completo *</label>
                        <input id="form[name]" name="form[name]"/>

                        <label htmlFor="form[marada]">Marada</label>
                        <textarea id="form[marada]" name="form[marada]"></textarea>

                        <label htmlFor="form[obervacoes]">Obervações</label>
                        <input id="form[obervacoes]" name="form[obervacoes]"/>
                    </div>

                    <div className="half">
                        <label htmlFor="form[day]">Data nascimento</label>
                        <input id="form[day]" name="form[day]"/><input id="form[month]" name="form[month]"/><input
                        id="form[year]" name="form[year]"/>

                        <label htmlFor="form[phone]">Contacto telefónico *</label>
                        <input id="form[phone]" name="form[phone]"/><br/>

                        <label htmlFor="form[email]">E-mail *</label>
                        <input id="form[email]" name="form[email]"/>

                        <label htmlFor="form[numero]">Numero utente de saúde *</label>
                        <input id="form[numero]" name="form[numero]"/>
                    </div>

                </div>

                <div className="border-bottom">
                    <h1>Pedido de marcação (consulta, exame)</h1>


                    <div className="half">
                        <input type="checkbox" name="form[1-consulta]" id="form[1-consulta]"/><label
                        htmlFor="form[1-consulta]">&#8200; 1º consulta</label>
                        <input type="checkbox" name="form[subsequente]" id="form[subsequente]"/><label
                        htmlFor="form[subsequente]">&#8200; Subsequente</label>
                        <br/>
                        <label htmlFor="form[especialidade]">Especialidade *</label>

                        <div className="big-text"><SpecialityList data={this.props.doctor.specialities}/></div>
                        <br/>
                        <label htmlFor="form[medico]">Médico *</label>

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

                    <div className="half"><Calendar doctor_id = {this.props.doctor.doctor_id} clinic_id = {this.state.clinic_id} selected={moment().startOf("day")}/>
                    </div>

                    <div className="break"></div>

                    <h2>MEDPro oferece consulta vasia em outras clínicas</h2>

                    <h3>(verificar se você quer escolher uma clínica)</h3>

                    <div className="half list">
                        <input type="checkbox" id="" name=""/><label htmlFor="">Clínica 1 - Especialidade -
                        Médico</label><br/>
                        <input type="checkbox" id="" name=""/><label htmlFor="">Clínica 1 - Especialidade -
                        Médico</label><br/>
                        <input type="checkbox" id="" name=""/><label htmlFor="">Clínica 1 - Especialidade -
                        Médico</label><br/>
                        <input type="checkbox" id="" name=""/><label htmlFor="">Clínica 1 - Especialidade -
                        Médico</label>
                    </div>

                    <div className="half align-right">consulta vasia na sua data e horário escolhido<br/>consulta
                        vasia
                        na sua data e horário escolhido<br/>consulta vasia na sua data e horário escolhido<br/>consulta
                        vasia na sua data e horário escolhido
                    </div>
                </div>

                <div>
                    <h1>Confirmação e outros informações</h1>

                    <h2>A sua escolha é</h2><br/>

                    <div id="person">
                        <img className="circular-parecidos"
                             src={'/resources/pics/' + this.props.doctor.image + '.png'}/>

                        <div className="name">{this.props.doctor.firstName} {this.props.doctor.lastName} </div>
                        <SpecialityList data={this.props.doctor.specialities}/>
                        <table>
                            <tbody>
                            <tr>
                                <td className="green">{this.state.clinic == undefined ? '' : this.state.clinic.commercial_name}</td>
                                <td>{this.state.clinic == undefined ? '' : this.state.clinic.address}</td>
                            </tr>
                            <tr>
                                <td className="green">Data escolhida</td>
                                <td>Data</td>
                            </tr>
                            <tr>
                                <td className="green">Hora escolhida</td>
                                <td>Hora</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>


                </div>

                <div className="center">
                    <input type="checkbox" name="form[agree]" id="form[agree]"/><label htmlFor="form[agree]"
                                                                                       className="special"> Li e
                    aceito
                    os termos e condições do MedPRO</label>
                    <br/><br/>
                    <button className="button center">Confirmar marcação</button>
                    <div className="break"></div>
                </div>


            </div>
        )
    }
});

var Schedule = connect(mapStateToProps)(ScheduleContainer);


module.exports = Schedule;