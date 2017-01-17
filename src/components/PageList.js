var React = require('react');
var Link = require('react-router').Link;
import {formQuery} from './utils.js'

function Pagination(searchType, specialityId, regionId, currentPage, maxPage, pathname, kids, home, network, orderBy) {
    var pages = [];
    /*console.log('Pagination ', searchType, specialityId, regionId, currentPage, maxPage, pathname, kids, home, network, orderBy)*/
    function page(pageText, pageClassName, pageValue, url) {
        this.pageText = pageText;
        this.pageClassName = pageClassName;
        this.pageValue = pageValue;
        this.url = url;
    }

    if (maxPage > 1) {

        if (currentPage > 1) {
            /*pages.push(new page('first', 'first', 1, {
                to: pathname,

                query: (searchType == 'doctors') ? formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'kids',
                        value: kids
                    },
                    {
                        name: 'home',
                        value: home
                    },
                    {
                        name: 'page',
                        value: 1
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ]) : formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'network',
                        value: network
                    },
                    {
                        name: 'page',
                        value: 1
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ])
            }));*/
            pages.push(new page('Página anterior', 'page-nav__switch-page page-nav__switch-page--prev', currentPage - 1, {
                to: pathname,

                query: (searchType == 'doctors') ? formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'kids',
                        value: kids
                    },
                    {
                        name: 'home',
                        value: home
                    },
                    {
                        name: 'page',
                        value: currentPage - 1,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ]) : formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'network',
                        value: network
                    },
                    {
                        name: 'page',
                        value: currentPage - 1,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ])
            }));
        }

        for (var i = currentPage - 3; i < currentPage + 4; i++) {
            if (i > 0 && i <= maxPage && i != currentPage) {
                pages.push(new page(i, 'page-nav__item', i, {
                    to: pathname,
                    query: (searchType == 'doctors') ? formQuery([
                        {
                            name: 'speciality',
                            value: specialityId
                        },
                        {
                            name: 'region',
                            value: regionId
                        },
                        {
                            name: 'kids',
                            value: kids
                        },
                        {
                            name: 'home',
                            value: home
                        },
                        {
                            name: 'page',
                            value: i,
                        },
                        {
                            name: 'orderBy',
                            value: orderBy
                        },
                    ]) : formQuery([
                        {
                            name: 'speciality',
                            value: specialityId
                        },
                        {
                            name: 'region',
                            value: regionId
                        },
                        {
                            name: 'network',
                            value: network
                        },
                        {
                            name: 'page',
                            value: i,
                        },
                        {
                            name: 'orderBy',
                            value: orderBy
                        },
                    ])
                }));
            }
            if (i == currentPage) {
                pages.push(new page(i, 'page-nav__item page-nav__item--active', i, {
                    to: pathname,
                    query: (searchType == 'doctors') ? formQuery([
                        {
                            name: 'speciality',
                            value: specialityId
                        },
                        {
                            name: 'region',
                            value: regionId
                        },
                        {
                            name: 'kids',
                            value: kids
                        },
                        {
                            name: 'home',
                            value: home
                        },
                        {
                            name: 'page',
                            value: i,
                        },
                        {
                            name: 'orderBy',
                            value: orderBy
                        },
                    ]) : formQuery([
                        {
                            name: 'speciality',
                            value: specialityId
                        },
                        {
                            name: 'region',
                            value: regionId
                        },
                        {
                            name: 'network',
                            value: network
                        },
                        {
                            name: 'page',
                            value: i,
                        },
                        {
                            name: 'orderBy',
                            value: orderBy
                        }
                    ])
                }));
            }
        }

        if (currentPage < maxPage) {
            pages.push(new page('...', 'page-nav__item page-nav__item--skip', currentPage + 1, {
                to: pathname,
                query: (searchType == 'doctors') ? formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'kids',
                        value: kids
                    },
                    {
                        name: 'home',
                        value: home
                    },
                    {
                        name: 'page',
                        value: currentPage + 1,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ]) : formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'network',
                        value: network
                    },
                    {
                        name: 'page',
                        value: currentPage + 1,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ])
            }));
            pages.push(new page('Página seguinte', 'page-nav__switch-page page-nav__switch-page--next', maxPage, {
                to: pathname,
                query: (searchType == 'doctors') ? formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'kids',
                        value: kids
                    },
                    {
                        name: 'home',
                        value: home
                    },
                    {
                        name: 'page',
                        value: maxPage,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ]) : formQuery([
                    {
                        name: 'speciality',
                        value: specialityId
                    },
                    {
                        name: 'region',
                        value: regionId
                    },
                    {
                        name: 'network',
                        value: network
                    },
                    {
                        name: 'page',
                        value: maxPage,
                    },
                    {
                        name: 'orderBy',
                        value: orderBy
                    },
                ])
            }));
        }

    }
    /*console.log('Pagination pages: ', pages)*/
    return (pages);

}

var PageList = React.createClass({
    render: function () {
        /*console.log('PageList ', this.props.location.data.pathname)*/
        var data = Pagination(this.props.searchType, this.props.specialityId, this.props.regionId, this.props.entities.currentPage, this.props.entities.maxPage, this.props.location.data.pathname, this.props.kids, this.props.home, this.props.network, this.props.orderBy);
        var pageNodes = data.map(function (page) {
            return (
                <Page key={page.pageValue + page.pageText} data={page}>
                </Page>
            );
        });

        return (
          /*<div className='pagination'>
            {pageNodes}
          </div>*/

          <ul className='page-nav'>
            {pageNodes}
          </ul>

          /*<ul className='page-nav'>
						<li className='page-nav__switch-page page-nav__switch-page--prev'>
							<a>Página anterior</a>
						</li>
						<li className='page-nav__item'>
							<a>1</a>
						</li>
						<li className='page-nav__item page-nav__item--skip'>
							<span>...</span>
						</li>
						<li className='page-nav__item'>
							<a>6</a>
						</li>
						<li className='page-nav__item page-nav__item--active'>
							<a>7</a>
						</li>
						<li className='page-nav__item'>
							<a>8</a>
						</li>
						<li className='page-nav__item'>
							<a>9</a>
						</li>
						<li className='page-nav__item'>
							<a>10</a>
						</li>
						<li className='page-nav__item page-nav__item--skip'>
							<span>...</span>
						</li>
						<li className='page-nav__item'>
							<a>12</a>
						</li>
						<li className='page-nav__switch-page page-nav__switch-page--next'>
							<a>Página seguinte</a>
						</li>
					</ul>*/
      );
    }
});

var Page = React.createClass({
    render: function () {
        return (
          <li className={this.props.data.pageClassName}>
            <Link to={`${this.props.data.url.to}`}
                  query={this.props.data.url.query}>{this.props.data.pageText}
            </Link>
          </li>
        );
    }
});

module.exports = PageList;
