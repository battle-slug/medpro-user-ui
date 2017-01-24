var React = require('react');
var Link = require('react-router').Link;
import {orderByCreator} from './actions.js';
import {formQuery} from './utils.js';
import DoctorsTypeFilter from './DoctorsTypeFilter.js'

var DoctorsFilters = React.createClass({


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
					<div className="filters">
						<div className="filters__found-items">
							<span className="filters__number">{this.props.doctors.totalFound}</span>
							<span className="filters__value">médicos</span>
						</div>
						<div className="filters__sort">
							<span className="filters__label">Ordenar por:</span>
              <Link to={`/search/${this.props.searchType}`}
                    query={queryReviews}
                    onClick={this.handleReviews}
                    className={this.props.orderBy === 'reviewsNumber' ? "filters__sort-item filters__sort-item--active" : "filters__sort-item"}>Avaliações
              </Link>
              <Link to={`/search/${this.props.searchType}`}
                    query={queryRating}
                    onClick={this.handleRating}
                    className={this.props.orderBy === 'rating' ? "filters__sort-item filters__sort-item--active" : "filters__sort-item"}>Rating
              </Link>
              <Link to={`/search/${this.props.searchType}`}
                    query={queryPrice}
                    onClick={this.handlePrice}
                    className={this.props.orderBy === 'price' ? "filters__sort-item filters__sort-item--active" : "filters__sort-item"}>Preço
              </Link>
						</div>
            <DoctorsTypeFilter {...this.props}/>
					</div>

          /*<div className="head">
              <div className="medicos"><h1>{this.props.doctors.totalFound}</h1> <h2>médicos</h2></div>
              <div className="order">
                  Ordenar por:
                  <Link to={`/search/${this.props.searchType}`}
                        query={queryReviews}
                        onClick={this.handleReviews}>Avaliações</Link>
                  <Link to={`/search/${this.props.searchType}`}
                        query={queryRating}
                        onClick={this.handleRating}>Rating</Link>
                  <Link to={`/search/${this.props.searchType}`}
                        query={queryPrice}
                        onClick={this.handlePrice}>Preço</Link>
              </div>
              <DoctorsTypeFilter {...this.props}/>
          </div>*/
        );
    }
});

module.exports = DoctorsFilters;
