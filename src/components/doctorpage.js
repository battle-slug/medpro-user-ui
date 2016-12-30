var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {searchTypeCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import Doctor from './Doctor.js'
import DocSimList from './similarsdocs.js'
import SideBar from './SideBar.js'
import ReviewList from './reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'
import SpecialityList from './SpecialityList.js'
var DocContainer = React.createClass({

    render: function () {
        var index = false;
        var ind = 'isDoctorPage';
        console.log("Doctor is ", this.props.doctor)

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
                        <span>{this.props.doctor.firstName} {this.props.doctor.lastName}</span>
                      </h1>
                      <div className="rating">
                        <div className="rating__block">
                          <span className="rating__name">Rating</span>
                          <span className="rating__value">4,3</span>
                          <span className="rating__overall">5</span>
                        </div>
                        <div className="rating__block">
                          <span className="rating__name">Avaliações</span>
                          <span className="rating__value">8</span>
                        </div>
                      </div>
                    </section>
                    <div className="main__content-additional">
          						{this.props.doctor.specialitiesInString}
          					</div>
                    <section className="doctor doctor--user doctor--doctor-page">
                      <Doctor ind={ind} data={this.props.doctor}/>

                    </section>
                      <div className="info">
                        <div className="especialidades brd-cyan-top">
                            <div>
                              <div>Serviços</div>
                              <div>
                                <div>{this.props.doctor.services}</div>
                              </div>
                            </div>
                            <div>
                            </div>
                            <div>
                              <div>Cursos</div>
                              <div>
                                  <div>{this.props.doctor.courses}</div>
                              </div>
                            </div>
                        </div>
                        <ReviewList data={this.props.doctor.reviews}/>
                        <DocSimList doctor={this.props.doctor}/>
                      </div>
                  </section>
                  <SideBar {...this.props}/>
                </section>
              </section>
              <Footer />
            </div>
        )
    }
});

DocContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doc = connect(mapStateToProps)(DocContainer);

module.exports = Doc;
