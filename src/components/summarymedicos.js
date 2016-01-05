var React = require('react');
var Link = require('react-router').Link;
import {orderByCreator} from './actions.js';
import {formQuery} from './utils.js';
import ChecksDoctors from './checkdoctors.js'

var SummaryMedicos = React.createClass({


    handleRating: function () {
        this.props.dispatch(orderByCreator('rating'))
    },

    handleReviews: function () {
        this.props.dispatch(orderByCreator('reviewsNumber'))
    },

    handlePrice: function () {
        this.props.dispatch(orderByCreator('price'))
    },

    render: function () {
        var queryRating = formQuery([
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
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: 'rating'
            },
        ])
        var queryReviews = formQuery([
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
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: 'reviewsNumber'
            },
        ])
        var queryPrice = formQuery([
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
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: 'price'
            },
        ])
        return (
            <div className="summary">
                <span className="total-medicos">{this.props.doctors.totalFound}</span> <span
                className="title-medicos">médicos</span>

    <span className="ordenar"><b>Ordenar par:</b> &nbsp;&nbsp;&nbsp;
        <Link
            to={`/search/${this.props.searchType}`}
            query={queryReviews}
            onClick={this.handleReviews}>Avaliações</Link> &nbsp;&nbsp;&nbsp;
        <Link
            to={`/search/${this.props.searchType}`}
            query={queryRating}
            onClick={this.handleRating}>Rating</Link> &nbsp;&nbsp;&nbsp;
        <Link
            to={`/search/${this.props.searchType}`}
            query={queryPrice}
            onClick={this.handlePrice}>Preço</Link></span>
                <ChecksDoctors {...this.props}/>
            </div>
        );
    }
});

module.exports = SummaryMedicos;
