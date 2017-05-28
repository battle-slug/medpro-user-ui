var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var createBrowserHistory = require('history/lib/createBrowserHistory');
var Provider = require('react-redux').Provider;

//import {setOptReducer} from './components/reducers.js'// comment when
//var createStore = require('redux').createStore;// served from tomcat

import {hideMessage} from './components/utils.js'

import store from './components/store.js' // uncomment when served from tomcat
import Index from './components/IndexPage.js'
import MakeAppointmentPage from './components/MakeAppointmentPage.js'
import ClinicPage from './components/ClinicPage.js'
import DoctorPage from './components/DoctorPage.js'
import Clinics from './components/ClinicsSearchPage.js'
import Doctors from './components/DoctorsSearchPage.js'
import Discounts from './components/DiscountsSearchPage.js'
import RegisterClinicPage from './components/RegisterClinicPage.js'
import RegistrationModalWindow from './components/RegistrationModalWindow.js'
import MakeAppointmentModalWindow from './components/MakeAppointmentModalWindow.js'
import SendFeedback from './components/SendFeedback.js'
import SendFeedbackModalWindow from './components/SendFeedbackModalWindow.js'
import {fetch, loadRegionsFromServer, loadSpecialitiesFromServer} from './components/utils.js'
import {regDispatcher, specDispatcher} from './components/dispatchers.js'

window.onload = init;

var initialState = {
    location: {
        hash: "",
        search: "",
        pathname: "/",
        port: "8080",
        hostname: "localhost",
        host: "localhost:8080",
        protocol: "http:",
        origin: "http://localhost:8080",
        href: "http://localhost:8080/",
        ancestorOrigins: {}
    },
    doctors: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    clinics: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    discounts: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    home: 'all',
    kids: 'all',
    searchType: "doctors",
    orderBy: "rating",
    network: 'all',
    region: {
        region_id: "all",
        regName: ""
    },
    speciality: {
        speciality_id: "all",
        specName: "",
        locale: "pt_PT"
    },
    optionsReg: [],
    optionsSpec: [],
    doctor: {
        clinics: [],
        specialities: [],
        reviews: []
    }
};

//const store = createStore(setOptReducer, initialState); // comment when served from tomcat

function init() {
    document.getElementById("fail-alert-close").addEventListener("click",
        hideMessage.bind(null, 'fail'));
    document.getElementById("success-alert-close").addEventListener("click",
        hideMessage.bind(null, 'success'));
    document.getElementById("confirm-alert-close").addEventListener("click",
        hideMessage.bind(null, 'confirm'));
    document.getElementById("fail-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'fail'));
    document.getElementById("success-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'success'));
    document.getElementById("confirm-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'confirm'));

    loadRegionsFromServer(regDispatcher);
    loadSpecialitiesFromServer(specDispatcher);
};
window.__INITIAL_STATE__ = initialState;

var history = createBrowserHistory();
history.listen(() => fetch(location));

ReactDOM.render(
    <Provider store={store}>
        <Router history={history}>
            <Route path="/" component={Index}/>
            <Route path="/search/doctors" component={Doctors}/>
            <Route path="/search/clinics" component={Clinics}/>
            <Route path="/clinics/:clinic_id" component={ClinicPage}/>
            <Route path="/doctors/:doctor_id" component={DoctorPage}/>
            <Route path="/schedule" component={MakeAppointmentPage}/>
            <Route path="/scheduling_successful" component={MakeAppointmentModalWindow}/>
            <Route path="/search/discounts" component={Discounts}/>
            <Route path="/register" component={RegisterClinicPage}/>
            <Route path="/registration_successful" component={RegistrationModalWindow}/>
            <Route path="/sendFeedback" component={SendFeedback}/>
            <Route path="/sendFeedback_successful" component={SendFeedbackModalWindow}/>
        </Router>
    </Provider>,
    document.getElementById("react_target")
);
