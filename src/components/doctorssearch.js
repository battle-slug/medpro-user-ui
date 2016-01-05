var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import {searchTypeCreator, homeCreator, kidsCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import Doctor from './doctor.js'
import SpecList from './speclist.js'
import {mapStateToProps} from './mapstatetoprops.js'
import SummaryMedicos from './summarymedicos.js'
import DoctorsList from './doctorslist.js'
import PageList from './pages.js'
import {formQuery, formUrl} from './utils.js'

var DoctorsContainer = React.createClass({

    handleTab: function () {
        console.log("handleTabDoctor fired, field");
        var url = formUrl('/search/clinics', [
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'network',
                value: this.props.network
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy == 'price' ? 'rating' : this.props.orderBy
            },
        ])
        this.props.dispatch(searchTypeCreator('clinics'))
        this.context.history.pushState(null, url)
    },


    render: function () {
        var index = false;

        return (
            <div>
                <Header />

                <div id="top-menu">
                    <div className="tabs">
                        <div className="button1notactive" onClick={this.handleTab}>* Clínicas</div>
                        <div className="button2active">* Médicos</div>
                        <span className="text">Encontre o seu médico ou clínica preferida</span>
                        <span className="arrows"></span>
                        <span className="text">Marque a sua consulta on-line!</span>
                    </div>

                    <SearchField index={index}
                        {...this.props}/>
                </div>

                <div id="body">
                    <div className="main">
                        <Breadcrumbs {...this.props}/>
                        <SummaryMedicos {...this.props}/>

                        <DoctorsList data={this.props.doctors.resultList}/>
                        <PageList entities={this.props.doctors}
                            {...this.props}/>

                        <div className="break"></div>

                        <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                            serviço melhor e mais conveniente para si
                        </div>
                    </div>
                    <SpecList {...this.props}/>
                </div>
                <img id="index-logo" src="/resources/images/logo.png"/>
            </div>
        );
    }
});

DoctorsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doctors = connect(mapStateToProps)(DoctorsContainer);

module.exports = Doctors;