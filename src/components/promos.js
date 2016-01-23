var React = require('react');
var moment = require('moment');
import SpecialityList from './specialitylist.js'

var PromoList = React.createClass({
    render: function () {
        var promoNodes = this.props.data.map(function (promo) {
            return (
                <Promo key={promo.promo_id} data={promo}>
                </Promo>
            );
        });
        return (
            <div>
                {promoNodes}
            </div>
        )
    }
});


var Promo = React.createClass({

    render: function () {
        var validity = moment(this.props.data.validTo, "YYYY-MM-DD");
        return (
            <div className="promo">
                <div className="title">
                    <h1>{this.props.data.name}</h1>

                    <SpecialityList data={this.props.data.specialities}/>
                </div>
                <div className="info">
                    <div className="short">
                        <h2>valido até</h2>

                        <h1>{validity.day()}</h1>

                        <h2>{validity.format("MMMM YYYY")}</h2>
                    </div>
                    <div className="banner">
                        <img src={'/resources/pics/banners/' + this.props.data.image + '.png'} width="500"/>
                    </div>
                </div>
                <div className="description">
                    {this.props.data.text}
                </div>
            </div>
        )
    }
});

module.exports = PromoList;