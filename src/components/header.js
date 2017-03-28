var React = require('react');
var Link = require('react-router').Link;

var Header = React.createClass({
  render: function () {
    return (
      <header className="page-header">
        <Link to="/" className="logo"></Link>
        <Link to="/search/promos" className="promo-btn">Promoções</Link>
      </header>
    );
  }
});

module.exports = Header;
