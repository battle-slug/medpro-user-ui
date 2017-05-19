var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
var Recaptcha = require('react-recaptcha');

var Link = require('react-router').Link;
import {mapStateToProps} from './mapstatetoprops.js';

var DOMPurify = require('dompurify');
require('moment/locale/pt');
import {USER_PIC_PATH, RECAPTCHA_KEY} from './env_variables.js'

import {setClinicsList} from './actions.js'

import {hideMessage, showMessage, loadDataFromServerAndPutToStore, loadDataFromServerAndReturn, showSpinner, hideSpinner} from './utils.js';

import {Validator} from './Validator.js';
import {REGION_ERROR, REPEATE_PASSWORD_ERROR} from './ValidationErrors.js';

var RegisterContainer = React.createClass({

    getInitialState: function () {
        return ({
            clinic: {
                clinic: {
                    specialities: [], insuranceCompanies: [], regions: {}, state: {}
                }, user: {}
            }, wrongFields: {clinic: {}, user: {}}, insuranceCompanies: [],
            specialities: JSON.parse(JSON.stringify(this.props.optionsSpec)),
            regions: JSON.parse(JSON.stringify(this.props.optionsReg)), agreed: false
        })
    },

    // this.state.specialities might not be ready by the time when this component is rendered, and
    // won't be
    // set in getInitialState() method.
    // That means we need to try set it during next props update if it wasn't already done.
    // We need to protectively do the same with this.state.regions as it uses the same mechanism
    // and hence is prone to the same error.
    componentWillReceiveProps(nextProps) {
        if (typeof this.state.specialities === 'undefined' || this.state.specialities.length == 0) {
            this.setState({
                specialities: JSON.parse(JSON.stringify(nextProps.optionsSpec))
            })
        }
        if (typeof this.state.regions === 'undefined' || this.state.regions.length == 0) {
            this.setState({
                regions: JSON.parse(JSON.stringify(nextProps.optionsReg))
            })
        }
    },

    componentDidMount: function () {
        this.loadInsuranceCompaniesFromServer();
    },

    loadInsuranceCompaniesFromServer: function () {
        function option(value, label) {
            this.value = value;
            this.label = label;
        }

        var newurl = '/api/inscompanies';
        $.ajax({
            url: newurl, dataType: 'json', cache: false, success: (function (data) {
                var options = [];
                for (var i = 0; i < data.length; i++) {
                    options.push(new option(data[i].id, data[i].name))
                }
                ;
                this.setState({
                    insuranceCompanies: options,
                    insuranceCompaniesBackup: JSON.parse(JSON.stringify(options))
                })
            }).bind(this), error: (function (xhr, status, err) {

            }).bind(this)
        });
    },

    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) {
            return;
        }
        var deleteSelectedSpec = this.deleteSelectedOption;
        var nodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.id;
            var name = mode === "specialities" ? option.specName : option.name;
            return (<div className="chosen-specs__item" key={id}>
                <span>{name}</span>
                <span className="Select-clear-zone"
                      onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
            </div>);
        });
        return <div className="chosen-specs">{nodes.length === 0 ? 'no options chosen' :
            nodes}</div>;
    },

    getOptionName: function (id, mode) {
        for (var i = 0; i < this.state[mode].length; i++) {
            if (this.state[mode][i].value === id) {
                return this.state[mode][i].label;
            }
        }
    },

    // Function for deletion selected items from the clinic object. After deletion
    // the item returned to the select list to be shown in select and be accessible
    // for selecting by user again.
    deleteSelectedOption: function (id, mode) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var toDelete = JSON.parse(JSON.stringify(this.state.clinic.clinic[mode]));

        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        tempClinic.clinic[mode] = selectedOptions;
        this.setState({
            clinic: tempClinic
        });
        // All the selects we have here are obligatory. That means that if any of them
        // contains no elements, the field should be marked as wrong.
        if (selectedOptions.length === 0 && mode == 'specialities') {
            var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
            tempWrongFields.clinic[mode] = true;
            this.setState({
                wrongFields: tempWrongFields
            });
        }
        this.addDeletedOptionToSelect(id, mode);
    },

    // Helper function for returning the item that was deleted from the clinic object
    // back to the corresponding select list.
    addDeletedOptionToSelect: function (id, mode) {
        var tempOptions = JSON.parse(JSON.stringify(this.state[mode]));

        switch (mode) {
            case 'insuranceCompanies':
                var allOptions = this.state.insuranceCompaniesBackup;
                break;

            case 'specialities':
                var allOptions = this.props.optionsSpec;
                break;
        }

        for (var i = 0; i < allOptions.length; i++) {
            if (id == allOptions[i].value) {
                tempOptions.push({value: allOptions[i].value, label: allOptions[i].label});
                break;
            }
        }
        tempOptions = tempOptions.sort(function (a, b) {
            var keyA = a.label, keyB = b.label;
            return keyA.localeCompare(keyB);
        });
        this.setState({[mode]: tempOptions});
    },

    deleteFromArrayById: function (array, id, mode) {
        console.log('array:', array, 'id to delete:', id, 'mode:', mode);
        var fieldName = mode === "specialities" ? "speciality_id" :
            mode === 'options' ? 'value' : "id";
        console.log(fieldName);
        var i = 0;
        while (i < array.length) {
            if (array[i][fieldName] == id) {
                console.log('found to delete ', id);
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    // Checks if value already exists in the array.
    valueExists (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] == id) {
                return true
            }
        }
        return false
    },

    // Function for adding selected items to the clinic object. The selected values
    // will be deleted from the corresponding select list and will not appear and
    // accessible for selection until they are not deleted from the clinic object.
    updateSelectedValues: function (fieldName, newValue) {
        console.log('Value selected:', newValue);
        var tempValue = newValue == "" ? 'all' : newValue;
        // Check if empty value selected or somehow selected a value that was already
        // selected before, and do not proceed if any.
        if (tempValue !== 'all' && !this.valueExists(this.state.clinic.clinic[fieldName], tempValue,
                fieldName)) {

            var optionName = this.getOptionName(tempValue, fieldName);

            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue, specName: optionName
            } : {id: tempValue, name: optionName};

            var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.state.wrongFields)));

            // if a value selected then at least one item is selected and field should
            // not longer be marked as wrong.
            tempWrongFields.clinic[fieldName] = false;
            tempClinic.clinic[fieldName].push(newOption);

            // Remove from the corresponding list of items accessible for selecting.
            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');

            this.setState({
                clinic: tempClinic, wrongFields: tempWrongFields, [fieldName]: tempOptions
            });
        }
    },

    updateRegion: function (value) {
        var tempWrongFields = (JSON.parse(JSON.stringify(this.state.wrongFields)));
        var tempFields = JSON.parse(JSON.stringify(this.state.clinic));
        if (value == '') {
            tempWrongFields.clinic.regions == REGION_ERROR;
        }
        var regionName = this.getOptionName(value, 'regions');
        tempFields.clinic.regions = {region_id: value, regName: regionName};
        this.setState({
            clinic: tempFields, wrongFields: tempWrongFields
        });
    },

    onFileChange: function (e) {
        if (e.target.files[0].size > 200000) {
            this.setState({
                logoName: "Sorry, file size should not exceed 200 kb"
            })
        }
        else {
            this.setState({
                logoName: e.target.files[0].name
            });
            this.getBase64Image(e.target.files[0], this.setStateCallback);
        }
    },

    setField: function (fieldName, wrong, value, type) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempClinicFields = (JSON.parse(JSON.stringify(this.state.clinic)));
        tempWrongFields[type][fieldName] = wrong;
        tempClinicFields[type][fieldName] = value;

        this.setState({
            wrongFields: tempWrongFields, clinic: tempClinicFields
        })
    },

    validateAllClinicFieldBeforeSaving: function (errors, tempWrongFields) {
        var requiredFieldsInClinic = ['commercial_name', 'email', 'nif', 'phone', 'address',
            'schedule', 'regions', 'specialities'];

        for (var i = 0; i < requiredFieldsInClinic.length; i++) {
            var error = Validator[requiredFieldsInClinic[i]](this.state.clinic.clinic[requiredFieldsInClinic[i]]);
            if (error) {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = false;
            }
        }
    },

    validateAllUserFieldBeforeSaving: function (errors, tempWrongFields) {
        var errorEmail = Validator.email(this.state.clinic.user.email);
        if (errorEmail) {
            tempWrongFields.user.email = errorEmail;
            errors.push(errorEmail);
        }
        else {
            tempWrongFields.user.email = false;
        }

        // Check if new password set.

        var passwordNewValidationResult = Validator.password(this.state.clinic.user.passwordNew);

        if (passwordNewValidationResult) {
            for (var i = 0; i < passwordNewValidationResult.length; i++) {
                errors.push(passwordNewValidationResult[i]);
            }
            tempWrongFields.user.passwordNew = passwordNewValidationResult;
            tempWrongFields.user.passwordNewRepeat = '';
        }
        else {
            tempWrongFields.user.passwordNew = false;
            tempWrongFields.user.passwordNewRepeat = false;
        }

        if (this.state.clinic.user.passwordNew != this.state.clinic.user.passwordNewRepeat) {
            console.log('passwords are different');
            errors.push(REPEATE_PASSWORD_ERROR);
            tempWrongFields.user.passwordNewRepeat = REPEATE_PASSWORD_ERROR;
        }
        else {
            tempWrongFields.user.passwordNewRepeat = false;
        }
    },

    sanitizeAllClinicFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['commercial_name', 'email', 'nif', 'phone', 'address', 'schedule',
            'description'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.state.clinic.clinic[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    sanitizeAllUserFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['email'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.state.clinic.user[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    onChangeAgree: function (event) {
        console.log('onChangeAgree', event.target.checked);
        this.setState({agreed: event.target.checked})
    },

    getBase64Image: function (imgElem, callback) {
        var reader = new FileReader();
        reader.addEventListener("load", function () {
            callback(reader.result);
        }, false);
        reader.readAsDataURL(imgElem);
    },

    setStateCallback: function(object) {
        this.setState({imageBase64: object});
    },

    addFieldToInfo(fieldName, type, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined. If field name contains 'password',
        // should be validated separately.
        if (fieldName.indexOf('password') == -1 && fieldName.indexOf('Password') == -1) {
            var validationResult = Validator[fieldName](value);
        }
        else {
            console.log('Validating password');
            var validationResult = Validator.password(value);
            if (fieldName == 'passwordNewRepeat' && (this.state.clinic.user.passwordNew != value)) {
                var validationResult = REPEATE_PASSWORD_ERROR;
            }
        }

        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value ? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError ? prohibitedTagsError : validationResult,
            value, type);
    },

    prepareForSaving: function (data) {


        data.clinic.imageBase64 = this.state.imageBase64;
        return data;
    },

    handleSaveButtonClick: function (event) {
        event.preventDefault();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var errors = [];

        this.validateAllClinicFieldBeforeSaving(errors, tempWrongFields);
        this.validateAllUserFieldBeforeSaving(errors, tempWrongFields);

        var sanitizingErrors = [];
        this.sanitizeAllClinicFieldsBeforeSaving(sanitizingErrors, tempWrongFields.clinic);
        this.sanitizeAllUserFieldsBeforeSaving(sanitizingErrors, tempWrongFields.user);

        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }

        this.setState({
            wrongFields: tempWrongFields
        });

        if (errors.length > 0) {
            showMessage('fail', 'Error', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Error, please check entered data"]
            });
            return;
        }

        showSpinner();

        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/register", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.prepareForSaving(this.state.clinic)), cache: false, success: function (data) {
                hideSpinner();
                this.context.history.pushState(null, '/registration_successful')
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                console.log("xhr.responseJSON:", xhr.responseJSON,'xhr.status',xhr.status, "status:", status, "err:", err);
                switch (xhr.status) {
                    case 403:
                        showMessage('fail', 'Error', ['Please login first']);
                        break;
                    case 422:
                        showMessage('fail', 'Error', xhr.responseJSON);
                        break;
                    default:
                        showMessage('fail', 'Error',
                            ['Error saving clinic details', 'yeeeeeaaah']);
                }
            }.bind(this)
        });
    },

    verifyRecaptchaCallback: function (response) {
        this.setField('recaptchaResponse', false, response, 'user');
        console.log(response);
    },

    onloadRecaptchaCallback: function () {
        console.log('REcaptcha rendered');
    },

    render: function () {
        return (
            <form className="form form--modal">
                <h1 className="form__title">Registração do clínica</h1>

                <div className="form__login-help-block">
                    <a href="/login">I already have an account</a>
                </div>
                <fieldset>
                    <legend className="form__header">General information</legend>
                    <div
                        className={this.state.wrongFields.clinic.commercial_name?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="1">Escreve o nome</label>
                        <input type="text" id="1" placeholder="Nome"
                               value={this.state.clinic.clinic.commercial_name}
                               onChange={this.addFieldToInfo.bind(this, 'commercial_name', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.address?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="2">Endereço</label>
                        <input type="text" id="2" placeholder="Escreve a morada"
                               value={this.state.clinic.clinic.address}
                               onChange={this.addFieldToInfo.bind(this, 'address', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.nif?"form__item invalid-input":"form__item"}>
                        <label htmlFor="4">NIF</label>
                        <input type="text" id="4" placeholder="Escreve o NIF"
                               value={this.state.clinic.clinic.nif}
                               onChange={this.addFieldToInfo.bind(this, 'nif', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.phone?"form__item invalid-input":"form__item"}>
                        <label htmlFor="3">Telefone</label>
                        <input type="text" id="3" placeholder="Escreve o telefone"
                               value={this.state.clinic.clinic.phone}
                               onChange={this.addFieldToInfo.bind(this, 'phone', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.email?"form__item invalid-input":"form__item"}>
                        <label htmlFor="5">Contacto email</label>
                        <input type="text" id="5" placeholder="Escreve o email principal"
                               value={this.state.clinic.clinic.email}
                               onChange={this.addFieldToInfo.bind(this, 'email', 'clinic')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <div className="form__item form__item--image">
                        <label>Logotipo</label>
                        {this.state.clinic.clinic.image ?
                            <img src={USER_PIC_PATH+this.state.clinic.clinic.image} alt="Imagem"
                                 width="70" height="70"/> : <span className="no-image">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>}

                        <div className="upload-image">
                            <input type="file" id="6" accept="image/gif, image/jpeg, image/png"
                                   onChange={this.onFileChange}/>
                            <label htmlFor="6">
                                <i className="fa fa-pencil"
                                   aria-hidden="true"></i>{this.state.logoName == undefined ?
                                'Escoger imagem' : this.state.logoName}</label>
                            <span className="upload-image__file-name invisible"><i
                                className="fa fa-picture-o"
                                aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                        </div>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.regions?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label>Region</label>
                        <Select ref="stateSelect"
                                value={this.state.clinic.clinic.regions.region_id}
                                options={this.props.optionsReg}
                                onChange={this.updateRegion}
                                searchable={true}
                                clearable={false}
                                placeholder="enter region"/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.specialities?"form__item invalid-input":"form__item"}>
                        <label>Especialidades</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.specialities}
                                onChange={this.updateSelectedValues.bind(this, "specialities")}
                                searchable={true}
                                placeholder="enter speciality"/>

                        {this.renderSelectedOptions("specialities",
                            this.state.clinic.clinic.specialities)}
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.insuranceCompanies?"form__item invalid-input":"form__item"}>
                        <label>Seguro</label>

                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.insuranceCompanies}
                                onChange={this.updateSelectedValues.bind(this, "insuranceCompanies")}
                                searchable={true}
                                placeholder="enter insurance company"/>


                        {this.renderSelectedOptions("insuranceCompanies",
                            this.state.clinic.clinic.insuranceCompanies)}

                    </div>

                    <div
                        className={this.state.wrongFields.clinic.description?"form__item invalid-input":"form__item"}>
                        <label htmlFor="7">Informação</label>
                        <textarea id="7" value={this.state.clinic.clinic.description}
                                  onChange={this.addFieldToInfo.bind(this, 'description', 'clinic')}/>
                    </div>

                    <div
                        className={this.state.wrongFields.clinic.schedule?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                        <label htmlFor="8">Hórario</label>
                        <input type="text" id="8" placeholder="Escreve o hórario da clinica"
                               value={this.state.clinic.clinic.schedule}
                               onChange={this.addFieldToInfo.bind(this, 'schedule', 'clinic')}/>
                    </div>

                </fieldset>


                <fieldset>
                    <legend className="form__header">Аuthorization information</legend>

                    <div
                        className={this.state.wrongFields.user.email?"form__item invalid-input":"form__item"}>
                        <label htmlFor="10">Email<sup>*</sup></label>
                        <input type="text"
                               id="10" placeholder="Do something"
                               value={this.state.clinic.user.email}
                               onChange={this.addFieldToInfo.bind(this, 'email','user')}/>
                    </div>
                    <div
                        className={this.state.wrongFields.user.passwordNew?"form__item invalid-input":"form__item"}>
                        <label htmlFor="13">Create password<sup>*</sup></label>
                        <input type="password" id="13" placeholder="Do something"
                               onChange={this.addFieldToInfo.bind(this, 'passwordNew','user')}/>
                    </div>
                    <div
                        className={this.state.wrongFields.user.passwordNewRepeat?"form__item invalid-input":"form__item"}>
                        <label htmlFor="14">Confirme o password<sup>*</sup></label>
                        <input type="password" id="14" placeholder="Do something"
                               onChange={this.addFieldToInfo.bind(this, 'passwordNewRepeat','user')}/>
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
                <div className="form__item form__item--terms-checkbox">
                    <input type="checkbox" id="terms" name="terms-agree"
                           onChange={this.onChangeAgree}/>
                    <label htmlFor="terms">
                        <span>Li e aceito os <a href="/terms.html">termos e condições</a> do MedPRO</span>
                    </label>
                </div>
                {this.state.agreed ?
                    <button className="btn form__btn" onClick={this.handleSaveButtonClick}><span>Confirmar
                        registracação</span></button> : null}
            </form>
        );
    }
});

RegisterContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var RegisterClinicForm = connect(mapStateToProps)(RegisterContainer);

module.exports = RegisterClinicForm;
