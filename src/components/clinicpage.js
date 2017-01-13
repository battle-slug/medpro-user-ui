var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {setClinDocsCreator, searchTypeCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import Clinic from './Clinic.js'
import Doctor from './Doctor.js'
import ClinSimList from './similarsclins.js'
import SideBar from './SideBar.js'
import ReviewsList from './Reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'
import PromoList from './Promos.js'
var ClinContainer = React.createClass({

    getInitialState: function () {
        return ({
            clinTab: 'doctors',
            searchable: true,
            doctors: [],
            data: [],
            promos: {resultList: []}
        })
    },

    loadPromosFromServer: function (clinic, specId) {
        var newurl = '/api/promos/?clinic=' + clinic.clinic_id + '&speciality=' + specId;
        $.ajax({
            url: newurl,
            dataType: 'json',
            cache: false,
            success: (function (data) {
                this.setState({promos: data})
            }).bind(this),
            error: (function (xhr, status, err) {
                console.error("Error in loadResultsFromServer, url is ", newurl, status, err.toString());
            }).bind(this)
        });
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
        this.setState({clinTab: value})
        if (value === 'promos') {
            this.loadPromosFromServer(this.props.clinic, this.state.specId);
        }
    },


    render: function () {
        var index = false;
        var ind = 'isClinicPage';

        var district = this.props.clinic.address === null ? '' : this.props.clinic.address.split(',')[0];

        return (
          <div className="container container--user">
            <Header />
            <section className="main">
              <section className="main__header">
                <SearchField history={this.context.history}
                             index={index}
                             {...this.props}/>
              </section>
              <section className="main__content">
                <section className="main__content-block">
                  <Breadcrumbs ind={ind} {...this.props}/>
                  <section className="main__content-wrapper">
                    <h1 className="main__content-header">
                      <span>{this.props.clinic.commercial_name}</span>
                    </h1>
                    <div className="rating">
                      <div className="rating__block">
                        <span className="rating__name">Rating</span>
                        <span className="rating__value">{this.props.clinic.rating}</span>
                        <span className="rating__overall">5</span>
                      </div>
                      <div className="rating__block">
                        <span className="rating__name">Avaliações</span>
                        <span className="rating__value">{this.props.clinic.reviewsNumber}</span>
                      </div>
                    </div>
                  </section>
                  <div className="main__content-additional">
						        {this.props.clinic.regions === null ? '' : <Link to="#">{this.props.clinic.regions.regName}</Link>}
					        </div>
                  <section className="doctor doctor--user doctor--doctor-page">
                    <Clinic ind={ind} data={this.props.clinic}/>
                  </section>
                </section>
                <SideBar {...this.props}/>
              </section>
            </section>
            <Footer/>
          </div>

            /*<div id="div_clinicas">
                <Header />
                <SearchField history={this.context.history} index={index}
                    {...this.props}/>

                <div id="main">
                    <div className="info">
                        <Breadcrumbs ind={ind} {...this.props}/>

                        <h1>{'Clinics ' + district}</h1>

                        <h2 className="brd-cyan-bottom">{this.props.clinic.regions === null ? '' : this.props.clinic.regions.regName}</h2>

                        <Clinic data={this.props.clinic} ind={ind}/>

                        <div className="completa">
                            <div className="buttons">
                                <a className={this.state.clinTab=='doctors'?'green':'cyan'}
                                   onClick={this.state.clinTab!=='doctors'?this.clinTabClick.bind(null, 'doctors'):''}>Médicos</a>
                                <a
                                    className={this.state.clinTab=='reviews'?'green':'cyan'}
                                    onClick={this.state.clinTab!=='reviews'?this.clinTabClick.bind(null, 'reviews'):''}>Avaliações</a>
                                <a
                                    className='red'
                                    onClick={this.state.clinTab!=='promos'?this.clinTabClick.bind(null, 'promos'):''}>Ações</a>
                            </div>
                        </div>


                        {this.state.clinTab == 'doctors' ?
                            <ClinDocList {...this.props}/> : this.state.clinTab == 'reviews' ?
                            <ReviewsList data={this.props.clinic.reviews}/> :
                            <PromoList data={this.state.promos.resultList}/>}
                        <hr />
                        <ClinSimList clinic={this.props.clinic}/>

                    </div>
                    <SideBar {...this.props}/>
                </div>
                <Footer />
            </div>*/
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
        var ind = 'isClinicPage';
        var docNodes = this.props.clindocs.map(function (doc) {
            return (
                <Doctor key={doc.doctor_id} data={doc} ind={ind}>
                </Doctor>
            );
        })
        return (
            <div className="persons">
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
