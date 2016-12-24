var React = require('react');
import Header from './Header.js';
import RegisterClinicForm from './RegisterClinicForm.js';
import Footer from './Footer.js';

var RegisterClinicPage = React.createClass({
  render: function () {
    return (
      <div className="container container--user">
        <Header/>
        <section className="main">
          <RegisterClinicForm/>
        </section>
        <Footer/>
      </div>
    )
  }
});

module.exports = RegisterClinicPage;
