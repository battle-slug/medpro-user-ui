var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import {searchTypeCreator, homeCreator, kidsCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import Doctor from './Doctor.js'
import SideBar from './SideBar.js'
import {mapStateToProps} from './mapstatetoprops.js'
import DoctorsFilters from './DoctorsFilters.js'
import DoctorsList from './doctorslist.js'
import PageList from './PageList.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'

var DoctorsContainer = React.createClass({

    render: function () {
        var index = false;
        var ind = 'isSearchPage';

        return (
            /*<div id="div_especialistas">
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
                        <DoctorsFilters {...this.props}/>
                        <DoctorsList data={this.props.doctors.resultList}/>

                        <div className="main-footer">
                            <PageList entities={this.props.doctors}
                                {...this.props}/>


                            <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                                serviço melhor e mais conveniente para si
                            </div>
                        </div>
                    </div>
                    <SideBar {...this.props}/>
                </div>
                <Footer />
            </div>*/

          <div className="container container--user">
            <Header/>
            <section className="main">
              <Link to="/promos" className="promo-btn">Promoções</Link>

              <section className="main__header">
                <SearchField history={this.context.history}
                             index={index}
                             handleTab={this.handleTab}
                             {...this.props}/>
              </section>

              <section className="main__content">

                <section className="main__content-block">
                  <Breadcrumbs ind={ind} {...this.props}/>

        					<h1 className="main__content-header">
        						<span>Médicos</span>
        					</h1>

                  <DoctorsFilters {...this.props}/>
                  <DoctorsList data={this.props.doctors.resultList}/>
                  <PageList entities={this.props.doctors}
                            {...this.props}/>
                </section>

                <SideBar {...this.props}/>
              </section>
            </section>
            <Footer/>
          </div>
        );
    }
});

DoctorsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doctors = connect(mapStateToProps)(DoctorsContainer);

module.exports = Doctors;
