var React = require('react');
var connect = require('react-redux').connect;
var Link = require('react-router').Link;
import Header from './Header.js'
import Counters from './Counters.js'
import SearchField from './SearchField.js'
import Footer from './Footer.js'
import {mapStateToProps} from './mapstatetoprops.js'

require("../../sass/full.scss");

var IndexContainer = React.createClass({
    render: function () {
        var index = true;
        return (
          <div className="container container--user">
            <Header/>
            <section className="main">
              <Link to="/search/promos" className="promo-btn">Promoções</Link>
              <h1 className="index-header">
                <div className="index-header__item">
                  Encontre o seu médico ou clínica preferida
                </div>
                <div className="index-header__item">
                  Marque a sua consulta on-line!
                </div>
              </h1>
              <SearchField index={index}
                           {...this.props}
                           history={this.context.history}/>
              <Counters/>
            </section>
            <Footer/>
          </div>
        );
    }
});

IndexContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Index = connect(mapStateToProps)(IndexContainer);

module.exports = Index;
