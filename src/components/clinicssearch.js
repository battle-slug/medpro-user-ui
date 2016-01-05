var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import {searchTypeCreator, networkCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import ClinicsList from './clinicslist.js'
import SummaryClinics from './summaryclinics.js'
import SpecList from './speclist.js'
import {mapStateToProps} from './mapstatetoprops.js'
import PageList from './pages.js'
import {formQuery, formUrl} from './utils.js'



var ClinicsContainer = React.createClass({
    handleTab: function () {
        this.props.dispatch(searchTypeCreator('doctors'))
        var url = formUrl('/search/doctors', [
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'kids',
                value: this.props.kids
            },
            {
                name: 'home',
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            },
        ]);
        this.context.history.pushState(null, url)
    },

    render: function () {
        var index = false;
        return (
            <div>
                <Header />

                <div id="top-menu">

                    <div className="tabs">
                        <div className="button1active">* Clínicas</div>
                        <div className="button2notactive" onClick={this.handleTab}>* Médicos</div>
                        <span className="text">Encontre o seu médico ou clínica preferida</span>
                        <span className="arrows"></span>
                        <span className="text">Marque a sua consulta on-line!</span>
                    </div>

                    <SearchField index={index}
                        {...this.props}/>
                </div>
                <div id="body">
                    <div className="main">
                        <Breadcrumbs specialityDescription={this.props.clinics.specialityDescription}
                            {...this.props}/>
                        <SummaryClinics {...this.props}/>
                        <ClinicsList data={this.props.clinics.resultList}/>

                        <PageList entities={this.props.clinics}
                            {...this.props}/>

                        <div className="break"></div>

                        <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                            serviço melhor e mais conveniente para si
                        </div>
                    </div>
                    <SpecList {...this.props}/>
                </div>
                <img
                    id="index-logo"
                    src="/resources/images/logo.png"/>
            </div>
        );
    }
});

ClinicsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Clinics = connect(mapStateToProps)(ClinicsContainer);

module.exports = Clinics;