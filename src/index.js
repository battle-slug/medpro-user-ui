var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var createBrowserHistory = require('history/lib/createBrowserHistory');
var Provider = require('react-redux').Provider;


import store from './components/store.js'
import Index from './components/index.js'
import Schedule from './components/schedule.js'
import Clin from './components/clinicpage.js'
import Doc from './components/doctorpage.js'
import Clinics from './components/clinicssearch.js'
import Doctors from './components/doctorssearch.js'
import {fetch, loadRegionsFromServer, loadSpecialitiesFromServer} from './components/utils.js'
import {regDispatcher, specDispatcher} from './components/dispatchers.js'

window.onload = init;

function init() {
    loadRegionsFromServer(regDispatcher);
    loadSpecialitiesFromServer(specDispatcher);
};

//window.__INITIAL_STATE__ = initialState;

var history = createBrowserHistory();
history.listen(() => fetch(location));

ReactDOM.render(
    <Provider store={store}>
        <Router history={history}>
            <Route path="/" component={Index}/>
            <Route path="/search/doctors" component={Doctors}/>
            <Route path="/search/clinics" component={Clinics}/>
            <Route path="/clinics/:clinic_id" component={Clin}/>
            <Route path="/doctors/:doctor_id" component={Doc}/>
            <Route path="/schedule" component={Schedule}/>
        </Router>
    </Provider>,
    document.getElementById("container")
)