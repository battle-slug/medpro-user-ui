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
import DiscountsList from './DiscountsList.js'

var DiscountsContainer = React.createClass({
  render: function () {
    var index = false;
    var ind = 'isSearchPage';
    // console.log(this.props.discounts);
    // console.log(this.props.discounts.totalFound);
    return (
      <div className="container container--user">
        <Header/>
        <section className="main">
          <SearchField history={this.context.history} index={index}
              {...this.props}/>
          <section className="main__content">

            <section className="main__content-block">
              <Breadcrumbs ind={ind} {...this.props}/>

    					<h1 className="main__content-header">
    						<span>Promoções</span>
    					</h1>

              <div className="filters">
    						<div className="filters__found-items">
    							<span className="filters__number">{this.props.discounts.totalFound}</span>
    							<span className="filters__value">promoções</span>
    						</div>
    					</div>

              <DiscountsList data={this.props.discounts.resultList}/>
              <PageList entities={this.props.discounts}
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

DiscountsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Discounts = connect(mapStateToProps)(DiscountsContainer);

module.exports = Discounts;
