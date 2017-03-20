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
                <a href="login" className="page-footer__link">Login</a>
              </li>
              <li className="page-footer__item">
                <a href="about" className="page-footer__link">Sobre nos</a>
              </li>
              <li className="page-footer__item">
                <a href="faq" className="page-footer__link">FAQ</a>
              </li>
              <li className="page-footer__item">
                <a href="terms" className="page-footer__link">Termos e condições</a>
              </li>
              <li className="page-footer__item">
                <a href="prices" className="page-footer__link">Programma dos parceiros</a>
              </li>
              <li className="page-footer__item">
                <a href="#" className="page-footer__link">Contatos</a>
              </li>
            </ul>
            <ul className="page-footer__block">
              <li className="page-footer__item">
                <a href="#" className="page-footer__social page-footer__social--facebook"></a>
              </li>
              <li className="page-footer__item">
                <a href="#" className="page-footer__social page-footer__social--twitter"></a>
              </li>
              <li className="page-footer__item">
                <a href="#" className="page-footer__social page-footer__social--linkedin"></a>
              </li>
              <li className="page-footer__item">
                <a href="#" className="page-footer__social page-footer__social--google"></a>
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
