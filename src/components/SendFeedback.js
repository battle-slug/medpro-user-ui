var React = require('react');
var Select = require('react-select');
var Recaptcha = require('react-recaptcha');
import Header from './Header.js';
import Footer from './Footer.js';

import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn, showSpinner, hideSpinner} from './utils.js';

import {Validator} from './Validator.js';

import {RECAPTCHA_KEY} from './env_variables.js'

var SendFeedback = React.createClass({

    getInitialState: function () {
        return ({
            optionsSubject: [{"value": 'Erro na página', "label": 'Erro na página'},
                {"value": 'Proposta de negócios', "label": 'Proposta de negócios'},
                {"value": 'Pergunta', "label": 'A sua pergunta sobre o site'}],
            emailMessage: {},
            wrongFields:{}
        })
    },

    setField: function (fieldName, wrong, value) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempEmailMessage = JSON.parse(JSON.stringify(this.state.emailMessage));
        tempWrongFields[fieldName] = wrong;
        tempEmailMessage[fieldName] = value;
        this.setState({
            wrongFields: tempWrongFields,
            emailMessage: tempEmailMessage
        })
    },

    addFieldToInfo(fieldName, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined. If field name contains 'password',
        // should be validated separately.
        var validationResult = Validator[fieldName](value);
        this.setField(fieldName, validationResult, value);
    },

    updateSelectedValues: function (newValue) {
        var tempEmailMessage = JSON.parse(JSON.stringify(this.state.emailMessage));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempEmailMessage.subject = newValue;
        tempWrongFields.subject = false;
        this.setState({
            emailMessage: tempEmailMessage,
            wrongFields: tempWrongFields
        });
    },

    validateSendFields: function (errors, tempWrongFields) {
        var requiredFields = ['senderEmail', 'subject', 'text'];

        for (var i = 0; i < requiredFields.length; i++) {
            var error = Validator[requiredFields[i]](this.state.emailMessage[requiredFields[i]]);
            if (error) {
                tempWrongFields[requiredFields[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields[requiredFields[i]] = false;
            }
        }
    },

    verifyRecaptchaCallback: function (response) {
        this.setField('recaptchaResponse', false, response);
        console.log(response);
    },

    onloadRecaptchaCallback: function () {
        console.log('REcaptcha rendered');
    },

    handleSendButtonClick: function (event) {
        event.preventDefault();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var errors = [];

        this.validateSendFields(errors, tempWrongFields);

        this.setState({
            wrongFields: tempWrongFields
        });

        if (errors.length > 0) {
            showMessage('fail', 'Erro', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Erro, por favor verifique a data inserida"]
            });
            return;
        }

        showSpinner();

        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/sendMessage", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.state.emailMessage),
            cache: false, success: function (data) {
                hideSpinner();
                this.context.history.pushState(null, '/sendFeedback_successful')
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                console.log("xhr.responseJSON:", xhr.responseJSON, 'xhr.status', xhr.status,
                    "status:", status, "err:", err);
                switch (xhr.status) {
                    case 422:
                        showMessage('fail', 'Erro', ['Erro, por favor verifique a data inserida']);
                        break;
                    default:
                        showMessage('fail', 'Erro', ['Por favor tente mais tarde']);
                }
            }.bind(this)
        });
    },

    render: function () {
        return (
            <div className="container container--user">
                <Header />
                <section className="main">

                    <section className="main__header">
                        <h1 className="main__page-title main__page-title--none">Feedback</h1>
                    </section>
                    <section className="main__content main__content--feedback additional-page">
                        <p className="additional-page__text">
                            Antes de entrar em contato connosco, veja por favor em <a href="/faq.html"
                                                                    className="additional-page__feedback-link">section
                            para perguntas mais frequentes </a>, onde encontrará as diversas explicações.
                        </p>

                        <form className="form">
                            <fieldset>
                                <legend className="form__header">
                                    O seu pedido
                                </legend>

                                <div className={this.state.wrongFields.senderEmail?"form__item invalid-input":"form__item"}>
                                    <label htmlFor="1">Email<sup>*</sup></label>
                                    <input type="text" id="1"
                                           placeholder="Exemplo: name@example.com"
                                           onChange={this.addFieldToInfo.bind(this, 'senderEmail')}/>
                                </div>

                                <div className={this.state.wrongFields.subject?"form__item invalid-input":"form__item"}>
                                    <label>Assunto<sup>*</sup></label>
                                    <Select ref="stateSelect"
                                            options={this.state.optionsSubject}
                                            value={this.state.emailMessage.subject}
                                            onChange={this.updateSelectedValues}
                                            searchable={false}
                                            clearable={false}
                                            placeholder="Sujeito"/>
                                </div>

                                <div className={this.state.wrongFields.text?"form__item invalid-input":"form__item"}>
                                    <label htmlFor="2">Mensagem<sup>*</sup></label>
                                    <textarea id="2" placeholder="Insira o texto de sua mensagem aqui" onChange={this.addFieldToInfo.bind(this, 'text')}></textarea>
                                </div>
                            </fieldset>

                            <div className="captcha" ref="recaptchaTarget">
                                <Recaptcha
                                    sitekey={RECAPTCHA_KEY}
                                    render="explicit"
                                    onloadCallback={this.onloadRecaptchaCallback}
                                    verifyCallback={this.verifyRecaptchaCallback}
                                    />
                            </div>

                            <button className="btn form__btn" onClick={this.handleSendButtonClick}>
                                <span>Enviar mensagem</span>
                            </button>
                        </form>
                    </section>

                </section>
                <Footer/>
            </div>
        )
    }
});

SendFeedback.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = SendFeedback;
