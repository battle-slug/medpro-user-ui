var React = require('react');
var Link = require('react-router').Link;

var Header = React.createClass({
  render: function () {
    return (
      <header className="page-header">
        <Link to="/" className="logo"></Link>
        <a href="/login" className="page-header__login">
          <i className="fa fa-lock" aria-hidden="true"></i>
          <span>Entrar para clínicas</span>
        </a>
        {this.props.ind === 'isRegisterPage' ? null : <Link to="/search/discounts" className="promo-btn">Promoções</Link>}
      </header>
    );
  }
});

module.exports = Header;
