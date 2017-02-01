var React = require('react');

var PageHeader = React.createClass({
  render: function() {
    /*console.log('2');*/
    return (
      <section className="main__content-wrapper">
        <h1 className="main__content-header">
          <span>{this.props.ind === 'isClinicPage' ? this.props.clinic.commercial_name : this.props.doctor.firstName + ' ' +  this.props.doctor.lastName}</span>
        </h1>
        {this.props.clinic.reviewsNumber === 0 || this.props.doctor.reviewsNumber === null ? null :
          <div className="rating">
            <div className="rating__block">
              <span className="rating__name">Rating</span>
              <span className="rating__value">{this.props.ind === 'isClinicPage' ? this.props.clinic.rating : this.props.doctor.rating}</span>
              <span className="rating__overall">5</span>
            </div>
            <div className="rating__block">
              <span className="rating__name">Avaliações</span>
              <span className="rating__value">{this.props.ind === 'isClinicPage' ? this.props.clinic.reviewsNumber : this.props.doctor.reviewsNumber}</span>
            </div>
          </div>
        }
      </section>
    )
  }
});

module.exports = PageHeader;
