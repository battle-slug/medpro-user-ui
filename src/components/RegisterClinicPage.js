var React = require('react');
import Header from './Header.js';
import RegisterClinicForm from './RegisterClinicForm.js';
import Footer from './Footer.js';

var RegisterClinicPage = React.createClass({
  render: function () {
    var ind = 'isRegisterPage';
    return (
      <div className="container container--user">
        <Header ind={ind}/>
        <section className="main">
          <RegisterClinicForm/>
        </section>
        <Footer/>
      </div>
    )
  }
});

module.exports = RegisterClinicPage;
