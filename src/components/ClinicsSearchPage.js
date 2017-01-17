var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import {searchTypeCreator, networkCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import ClinicsList from './clinicslist.js'
import ClinicsFilters from './ClinicsFilters.js'
import SideBar from './SideBar.js'
import {mapStateToProps} from './mapstatetoprops.js'
import PageList from './PageList.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'

var ClinicsContainer = React.createClass({

    render: function () {
        var index = false;
        var ind = 'isSearchPage';
        console.log('ind is', this.ind);

        return (
          <div className="container container--user">
            <Header/>
            <section className="main">
              <Link to="/promos" className="promo-btn">Promoções</Link>

              <SearchField history={this.context.history}
                           index={index}
                           handleTab={this.handleTab}
                           {...this.props}/>
              <section className="main__content">
                <section className="main__content-block">

                  <Breadcrumbs ind={ind} {...this.props}/>
                  <h1 className="main__content-header">
        						<span>Clínicas</span>
        					</h1>

                  <ClinicsFilters {...this.props}/>
                  <ClinicsList data={this.props.clinics.resultList}/>
                  <PageList entities={this.props.clinics}
                            {...this.props}/>

                </section>
                <SideBar {...this.props}/>
              </section>

            </section>
            <Footer/>
          </div>

          /*<div id="div_clinicas">
              <Header />

              <SearchField history={this.context.history} index={index} handleTab={this.handleTab}
                  {...this.props}/>

              <div id="main">
                  <div className="info">
                      <Breadcrumbs {...this.props}/>

                      <div className="note">
                          <h1>{this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.specName}</h1>
                          {this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.doctors.specialityDescription}
                      </div>

                      <ClinicsFilters {...this.props}/>

                      <ClinicsList data={this.props.clinics.resultList}/>

                      <div className="main-footer">
                          <PageList entities={this.props.clinics}
                              {...this.props}/>
                      </div>
                  </div>
                  <SideBar {...this.props}/>
              </div>
              <Footer />
          </div>*/
        );
    }
});

ClinicsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Clinics = connect(mapStateToProps)(ClinicsContainer);

module.exports = Clinics;
