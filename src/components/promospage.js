var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {searchTypeCreator} from './actions.js'
import Breadcrumbs from './Breadcrumbs.js'
import Header from './Header.js'
import SearchField from './SearchField.js'
import Doctor from './Doctor.js'
import SimilarDoctorsList from './SimilarDoctors.js'
import SideBar from './SideBar.js'
import ReviewsList from './Reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './Footer.js'
import PageList from './PageList.js'
import PromoList from './Promos.js'

var PromosContainer = React.createClass({

    render: function () {
        var index = false;

        return (
          <div className="container container--user">
            <Header/>
            <section className="main">

              <section className="main__header">
                <SearchField history={this.context.history} index={index}
                    {...this.props}/>
              </section>

              <section className="main__content">

                <section className="main__content-block">
                  <Breadcrumbs/>
                  
        					<h1 className="main__content-header">
        						<span>Promoções</span>
        					</h1>

                  <div className="filters">
        						<div className="filters__found-items">
        							<span className="filters__number">{this.props.promos.totalFound}</span>
        							<span className="filters__value">promoções</span>
        						</div>
        						<div className="filters__sort">
        							<span className="filters__label">Ordenar por:</span>
        							<a href="#" className="filters__sort-item filters__sort-item--active">Especialidade</a>
        							<a href="#" className="filters__sort-item">Data</a>
        						</div>
        						<div className="filters__search">
                      <Select/>
        						</div>
        					</div>

                  <PromoList data={this.props.promos.resultList}/>
                  <PageList entities={this.props.promos}
                      {...this.props}/>
                </section>

                <SideBar {...this.props}/>
              </section>
            </section>
            <Footer />
          </div>
        )
    }
});

PromosContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Promos = connect(mapStateToProps)(PromosContainer);

module.exports = Promos;
