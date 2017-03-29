var React = require('react');
var Link = require('react-router').Link;

var Header = React.createClass({
  render: function () {
    var isRegisterPage = true;
    return (
      <header className="page-header">
        <Link to="/" className="logo"></Link>
        <a href="/login" className="page-header__login">
          <i className="fa fa-lock" aria-hidden="true"></i>
          <span>Login for clinics</span>
        </a>
        {isRegisterPage ? null : <Link to="/search/promos" className="promo-btn">Promoções</Link>}
      </header>
    );
  }
});

module.exports = Header;
