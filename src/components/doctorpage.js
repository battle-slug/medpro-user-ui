var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {searchTypeCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import PageHeader from './PageHeader.js'
import Doctor from './Doctor.js'
import SimilarDoctorsList from './SimilarDoctors.js'
import SideBar from './SideBar.js'
import ReviewsList from './Reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'
import SpecialityList from './SpecialityList.js'

var DoctorContainer = React.createClass({

    render: function () {
        var index = false;
        var ind = 'isDoctorPage';
        /*console.log("Doctor is ", this.props.doctor)*/

        return (
          <div className="container container--user">
            <Header />
            <section className="main">
              <Link to="/search/promos" className="promo-btn">Promoções</Link>
              <SearchField history={this.context.history}
                           index={index}
                           {...this.props}/>
              <section className="main__content">
                <section className="main__content-block">
                  <Breadcrumbs ind={ind} {...this.props}/>
                  <PageHeader ind={ind} {...this.props}/>
                  <div className="main__content-additional">
        						{this.props.doctor.specialitiesInString}
        					</div>
                  <section className="doctor doctor--user doctor--doctor-page">
                    <Doctor ind={ind} data={this.props.doctor}/>
                  </section>
                </section>
                <SideBar {...this.props}/>
              </section>
            </section>
            <Footer />
          </div>
        )
    }
});

DoctorContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var DoctorPage = connect(mapStateToProps)(DoctorContainer);

module.exports = DoctorPage;
