var React = require('react');
var Link = require('react-router').Link;
import {orderByCreator, networkCreator} from './actions.js';
import {formQuery, formUrl} from './utils.js'

var RadioClinics = React.createClass({

    handleChange: function (e) {
        console.log("RadioClinics handle change: ", e.target.value)
        console.log("This props.network is", this.props.network)
        this.props.dispatch(networkCreator(e.target.value))
        var url = formUrl('/search/clinics', [
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'network',
                value: e.target.value
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            }
        ])
        this.context.history.pushState(null, url)
    },

    render: function () {
        return (
            <span className="atendimento">

        <label htmlFor="networkall">showall</label>
        <input type="radio" name="myRadioInput" value="all" id="networkall" onChange={this.handleChange}
               checked={this.props.network=='all'}/>
<label htmlFor="networkfalse">private</label>
    <input type="radio" name="myRadioInput" value="false" id="networkfalse" onChange={this.handleChange}
           checked={this.props.network=='false'}/>
<label htmlFor="networktrue">network</label>
    <input type="radio" name="myRadioInput" value="true" id="networktrue" onChange={this.handleChange}
           checked={this.props.network=='true'}/>

</span>
        );
    }
});

RadioClinics.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = RadioClinics;