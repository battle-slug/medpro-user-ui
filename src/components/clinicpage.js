var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;

import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import PageHeader from './PageHeader.js'
import Clinic from './Clinic.js'
import Doctor from './Doctor.js'
import SimilarClinicsList from './SimilarClinics.js'
import SideBar from './SideBar.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'

var ClinicContainer = React.createClass({

    getInitialState: function () {
      return ({
          clinicTab: 'doctors',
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
        this.props.dispatch(searchTypeCreator('doctors'));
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

    clinicTabClick: function (value) {
        this.setState({clinicTab: value});
        if (value === 'promos') {
            this.loadPromosFromServer(this.props.clinic, this.state.specId);
        }
    },

    render: function () {
        var index = false;
        var ind = 'isClinicPage';
        var district = this.props.clinic.address === null ? '' : this.props.clinic.address.split(',')[0];

        var query = formQuery([
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.clinic == undefined || this.props.clinic.regions == undefined?-1:this.props.clinic.regions.region_id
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
                value: this.props.orderBy
            },
        ]);

        return (
          <div className="container container--user">
            <Header />
            <section className="main">
              <Link to="/promos" className="promo-btn">Promoções</Link>
              <SearchField history={this.context.history}
                           index={index}
                           {...this.props}/>
              <section className="main__content">
                <section className="main__content-block">
                  <Breadcrumbs ind={ind} {...this.props}/>
                  <PageHeader ind={ind} {...this.props}/>
                  <div className="main__content-additional">
						        {this.props.clinic.regions === null ? '' : <Link to={`/search/clinics`}
                                                                                 query={query}>{this.props.clinic.regions.regName}</Link>}
					        </div>
                  <section className="doctor doctor--user doctor--doctor-page">
                    <Clinic ind={ind} data={this.props.clinic}
                                      clindocs={this.props.clindocs}
                                      clinicTab={this.state.clinicTab}
                                      promosResultList={this.state.promos.resultList}
                                      clinicTabClick={this.clinicTabClick}
                                      dispatch = {this.props.dispatch}
                                      optionsSpec={this.props.optionsSpec}/>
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
                                <a className={this.state.clinicTab=='doctors'?'green':'cyan'}
                                   onClick={this.state.clinicTab!=='doctors'?this.clinicTabClick.bind(null, 'doctors'):''}>Médicos</a>
                                <a
                                    className={this.state.clinicTab=='reviews'?'green':'cyan'}
                                    onClick={this.state.clinicTab!=='reviews'?this.clinicTabClick.bind(null, 'reviews'):''}>Avaliações</a>
                                <a
                                    className='red'
                                    onClick={this.state.clinicTab!=='promos'?this.clinicTabClick.bind(null, 'promos'):''}>Ações</a>
                            </div>
                        </div>


                        {this.state.clinicTab == 'doctors' ?
                            <ClinicDoctorsList {...this.props}/> : this.state.clinicTab == 'reviews' ?
                            <ReviewsList data={this.props.clinic.reviews}/> :
                            <PromoList data={this.state.promos.resultList}/>}
                        <hr />
                        <SimilarClinicsList clinic={this.props.clinic}/>

                    </div>
                    <SideBar {...this.props}/>
                </div>
                <Footer />
            </div>*/
        );
    }
});
ClinicContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var ClinicPage = connect(mapStateToProps)(ClinicContainer);

module.exports = ClinicPage;
