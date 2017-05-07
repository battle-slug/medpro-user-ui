var React = require('react');
var moment = require('moment');
var Link = require('react-router').Link;
import SpecialityList from './SpecialityList.js'
import {USER_PIC_PATH} from './env_variables.js'

var DiscountsList = React.createClass({
    render: function () {
      var discountsNodes = this.props.data.map(function (discount) {
        return (
          <Discount key={discount.id} data={discount}>
          </Discount>
        );
      });
      return (
        <ul className="promotion promotion--user">
          {discountsNodes}
        </ul>
      )
    }
});

var Discount = React.createClass({
  render: function () {
    var validity = moment(this.props.data.validTo, "YYYY-MM-DD");
    return (
			<li className="promotion__item">
				<div className="promotion__header">
					<h2 className="promotion__title">
            <Link to={`/clinics/${this.props.data.clinic_id}`}>{this.props.data.name}</Link>
          </h2>
					<div className="promotion__specs">
						<span>{this.props.data.specialitiesInString}</span>
					</div>
				</div>
        <div className="promotion__block">
          <div className="promotion__valid">
            <span className="promotion__valid-text">valido até</span>
            <span className="promotion__valid-text promotion__valid-text--date">{validity.date()}</span>
						<span className="promotion__valid-text">{validity.format("MMMM YYYY")}</span>
          </div>
					<div className="promotion__banner">
            <Link to={`/clinics/${this.props.data.clinic_id}`}>
              <img src={USER_PIC_PATH + this.props.data.image + '.png'} width="520" height="150" alt="Write your alternative text here"/>
            </Link>
          </div>
        </div>
        <p className="promotion__describe">
          {this.props.data.text}
        </p>
			</li>
    )
  }
});

module.exports = DiscountsList;
