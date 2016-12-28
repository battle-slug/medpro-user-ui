var React = require('react');
var moment = require('moment');
var Link = require('react-router').Link;
import SpecialityList from './SpecialityList.js'

var PromoList = React.createClass({
    render: function () {
        var promoNodes = this.props.data.map(function (promo) {
            return (
                <Promo key={promo.promo_id} data={promo}>
                </Promo>
            );
        });
        return (
            <ul className="promotion promotion--user">
              {promoNodes}
            </ul>
        )
    }
});


var Promo = React.createClass({

    render: function () {
        var validity = moment(this.props.data.validTo, "YYYY-MM-DD");
        return (
          /*<div className="promo">
              <div className="title">
                  <Link to={`/clinics/${this.props.data.clinic_id}`}><h1>{this.props.data.name}</h1></Link>

                  <SpecialityList data={this.props.data.specialities}/>
              </div>
              <div className="info">
                  <div className="short">
                      <h2>valido até</h2>

                      <h1>{validity.day()}</h1>

                      <h2>{validity.format("MMMM YYYY")}</h2>
                  </div>
                  <div className="banner">
                      <Link to={`/clinics/${this.props.data.clinic_id}`}><img
                          src={'/resources/pics/banners/' + this.props.data.image + '.png'} width="500"/></Link>
                  </div>
              </div>
              <div className="description">
                  {this.props.data.text}
              </div>
          </div>*/

					<li className="promotion__item">
						<div className="promotion__header">
							<h2 className="promotion__title">
                <Link to={`/clinics/${this.props.data.clinic_id}`}>{this.props.data.name}</Link>
              </h2>
							<div className="promotion__specs">
								<span>Urologia</span>,
								<span>Andrologia</span>
							</div>
						</div>
	          <div className="promotion__block">
	            <div className="promotion__valid">
	              <span className="promotion__valid-text">valido até</span>
	              <span className="promotion__valid-text promotion__valid-text--date">{validity.day()}</span>
								<span className="promotion__valid-text">{validity.format("MMMM YYYY")}</span>
	            </div>
							<div className="promotion__banner">
                <Link to={`/clinics/${this.props.data.clinic_id}`}>
                  <img src={'/resources/pics/banners/' + this.props.data.image + '.png'} width="520" height="150" alt="Write your alternative text here"/>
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

module.exports = PromoList;
