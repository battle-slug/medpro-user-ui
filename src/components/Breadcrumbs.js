var React = require('react');
var Link = require('react-router').Link;
import {currentRegIdCreator, currentSpecIdCreator} from './actions.js'
import {formQuery} from './utils.js'

var Breadcrumbs = React.createClass({

    handleClick: function () {
        this.props.dispatch(currentRegIdCreator('all'))
        this.props.dispatch(currentSpecIdCreator('all'))
    },


    render: function () {
        var query = this.props.searchType == 'doctors' ? formQuery([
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
                value: this.props.orderBy
            },
        ]) : formQuery([
            {
                name: 'network',
                value: this.props.network
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            },
        ]);
        // console.log('this.props.ind = ', this.props.ind);
        // console.log('this.props.searchType is', this.props.searchType);
        return (
          <nav className="breadcrumbs">
						<ul className="breadcrumbs__list">
							<li className="breadcrumbs__item">
								<Link to="/" className="breadcrumbs__link">Inicio</Link>
							</li>
							<li className="breadcrumbs__item">
              {this.props.specialityId === 'all' && this.props.ind === 'isSearchPage' ?
                <span className="breadcrumbs__link">
                  {this.props.searchType == 'doctors' ? 'Médicos' :
                  this.props.searchType == 'clinics' ? 'Clínicas' : 'Promoções'}
                </span> :
                <Link to={`/search/${this.props.searchType}`}
                      query={query}
                      onClick={this.handleClick}
                      className="breadcrumbs__link">{this.props.searchType == 'doctors' ? 'Médicos' :
                      this.props.searchType == 'clinics' ? 'Clínicas' : 'Promoções'}
                </Link>
              }
              </li>
              {this.props.ind === 'isDoctorPage' || this.props.ind === 'isClinicPage'
              || this.props.specialityId === 'all' ? null :
                <li className="breadcrumbs__item">
                  <Link to={`/search/${this.props.searchType}`}
                        query={{speciality: this.props.specialityId}}
                        className="breadcrumbs__link">{this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.specName}
                  </Link>
                </li>
              }
              {this.props.ind === 'isSearchPage' ? null :
                <li className="breadcrumbs__item">
                  <span className="breadcrumbs__link">
                  {this.props.ind === 'isClinicPage' ? this.props.clinic.commercial_name : this.props.ind === 'isDoctorPage' ? this.props.doctor.firstName + ' ' + this.props.doctor.lastName : null}
                  </span>
                </li>
              }
						</ul>
					</nav>
        );
    }
});

module.exports = Breadcrumbs;
