var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {setClinDocsCreator, searchTypeCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import Clinic from './clinic.js'
import Doctor from './doctor.js'
import ClinSimList from './similarsclins.js'
import SpecList from './speclist.js'
import ReviewList from './reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'


var ClinContainer = React.createClass({

    getInitialState: function () {
        return ({
            clinTab: 'doctors',
            searchable: true,
            doctors: [],
            data: []
        })
    },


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

    clinTabClick: function (value) {
        console.log("clinTabClick invoked, ", value)
        this.setState({clinTab: value})
    },


    render: function () {
        var index = false;
        var ind = 'clin';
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
                        <Breadcrumbs ind={ind} {...this.props}/>
                        <Clinic data={this.props.clinic} ind={ind}/>

                        <div className="break"></div>


                        <div id="clinica-menu">
                            <a className={this.state.clinTab=='doctors'?'current':'no'}
                               onClick={this.clinTabClick.bind(null, 'doctors')}>Médicos</a> <a
                            className={this.state.clinTab=='reviews'?'current':'no'}
                            onClick={this.clinTabClick.bind(null, 'reviews')}>Avaliações</a> <a
                            className={this.state.clinTab=='deals'?'current':'no'}
                            onClick={this.clinTabClick.bind(null, 'deals')}>Ações</a>
                        </div>

                        <div className="break"></div>
                        <hr />

                        {this.state.clinTab == 'doctors' ?
                            <ClinDocList {...this.props}/> : this.state.clinTab == 'reviews' ?
                            <ReviewList data={this.props.clinic.reviews}/> :
                            <ReviewList data={this.props.clinic.reviews}/>}
                        <hr />
                        <ClinSimList clinic={this.props.clinic}/>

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
ClinContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};
var Clin = connect(mapStateToProps)(ClinContainer);

var ClinDocList = React.createClass({

    componentDidMount: function () {
        this.loadDoctorsFromServer(this.props.clinic, this.state.specId)
    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.clinic.clinic_id !== this.props.clinic.clinic_id) {
            this.loadDoctorsFromServer(nextProps.clinic, this.state.specId)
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
            clinTab: 'doctors',
            searchable: true
        })
    },

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },


    renderOption: function (option) {
        return <span style={{ color: option.color }}>{option.label} </span>;
    },


    renderSpecValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    updateSpecValue (newValue) {
        this.loadDoctorsFromServer(this.props.clinic, newValue)
        this.setState({
            specId: newValue
        });
    },

    render: function () {
        var ind = true
        var docNodes = this.props.clindocs.map(function (doc) {
            return (
                <Doctor key={doc.doctor_id} data={doc} ind={ind}>
                </Doctor>
            );
        })
        return (
            <div>
                <div name="especialidade" id="especialidade">
                    <Select ref="stateSelect"
                            options={this.props.optionsSpec}
                            optionRenderer={this.renderOption}
                            value={this.state.specId}
                            onChange={this.updateSpecValue}
                            valueRenderer={this.renderSpecValue}
                            searchable={this.state.searchable}
                            placeholder="enter speciality to find doctor"/>
                </div>
                {docNodes}
            </div>
        )
    }
});

module.exports = Clin;