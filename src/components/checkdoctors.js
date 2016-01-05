var React = require('react');
var Link = require('react-router').Link;
import {formQuery, formUrl} from './utils.js'


var ChecksDoctors = React.createClass({
    handleChange: function (field, e) {
        console.log("handleAndTransit fired, field: ", field, "e: ", e);
        var checkedValue = e.target.checked ? e.target.checked : 'all';

        if (field == 'home') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'kids',
                    value: this.props.kids
                },
                {
                    name: 'home',
                    value: checkedValue
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.dispatch(homeCreator(checkedValue))
            this.context.history.pushState(null, url)
        }
        else if (field == 'kids') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'kids',
                    value: checkedValue
                },
                {
                    name: 'home',
                    value: this.props.home
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.dispatch(kidsCreator(checkedValue))
            this.context.history.pushState(null, url)
        }

    },

    render: function () {
        return (
            <span className="atendimento">
        <label htmlFor="home">Atendimento ao domicílio</label>
    <input id="home" type="checkbox" defaultChecked={this.props.home=='all'?false:true}
           onChange={this.handleChange.bind(this, 'home')}/>
<label htmlFor="kids">Para crianças</label>
<input id="kids" type="checkbox" defaultChecked={this.props.kids=='all'?false:true}
       onChange={this.handleChange.bind(this, 'kids')}/>
</span>
        );
    }
});

ChecksDoctors.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = ChecksDoctors;