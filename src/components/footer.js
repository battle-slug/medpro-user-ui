var React = require('react');
var Link = require('react-router').Link;

var Footer = React.createClass({
    render: function () {
        return (
          <footer className="page-footer">
            <Link to="/" className="logo"></Link>
            <ul className="page-footer__block">
              <li className="page-footer__item">
                <Link to="/register" className="page-footer__link">Registar clinica</Link>
              </li>
              <li className="page-footer__item">
                <Link to="/login" className="page-footer__link">Login</Link>
              </li>
              <li className="page-footer__item">
                <Link to="/about" className="page-footer__link">Sobre nos</Link>
              </li>
              <li className="page-footer__item">
                <Link to="/faq" className="page-footer__link">FAQ</Link>
              </li>
              <li className="page-footer__item">
                <Link to="/terms" className="page-footer__link">Termos e condições</Link>
              </li>
              <li className="page-footer__item">
                <Link to="/prices" className="page-footer__link">Programma dos parceiros</Link>
              </li>
              <li className="page-footer__item">
                <Link to="#" className="page-footer__link">Contatos</Link>
              </li>
            </ul>
            <ul className="page-footer__block">
              <li className="page-footer__item">
                <Link to="#" className="page-footer__social page-footer__social--facebook"></Link>
              </li>
              <li className="page-footer__item">
                <Link to="#" className="page-footer__social page-footer__social--twitter"></Link>
              </li>
              <li className="page-footer__item">
                <Link to="#" className="page-footer__social page-footer__social--linkedin"></Link>
              </li>
              <li className="page-footer__item">
                <Link to="#" className="page-footer__social page-footer__social--google"></Link>
              </li>
            </ul>
            <div className="page-footer__block">
              <span className="page-footer__copyright">All rights reserved. Copyright © 2016 — MedPRO LDA.</span>
            </div>
          </footer>
        )
    }
});

module.exports = Footer;
