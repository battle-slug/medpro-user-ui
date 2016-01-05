var React = require('react');
var Select = require('react-select');
var Link = require('react-router').Link;
import {locationCreator, currentSpecIdCreator, currentRegIdCreator, specNameCreator} from './actions.js'
import {formQuery, formUrl} from './utils.js'
var SearchField = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    getInitialState()
    {
        return {
            searchable: true,
            selectSpecValue: this.props.specialityId == 'all' ? undefined : this.props.specialityId,
            selectRegValue: this.props.regionId == 'all' ? undefined : this.props.regionId
        };
    },


    renderOption: function (option) {
        return <span style={{ color: option.color }}>{option.label} </span>;
    },


    renderRegValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    renderSpecValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    updateSpecValue (newValue) {

        var tempValue = newValue == "" ? 'all' : newValue

        var specName = this.getSpecName(tempValue)
        this.props.dispatch(currentSpecIdCreator(tempValue))
        this.props.dispatch(specNameCreator(specName))
        if (this.props.searchType == 'clinics') {
            var url = formUrl('/search/clinics', [
                {
                    name: 'speciality',
                    value: tempValue
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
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
            ])
            this.props.history.pushState(null, url)
        } else if (this.props.searchType == 'doctors') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: tempValue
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
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        }

        this.setState({
            selectSpecValue: newValue
        });
    },

    updateRegValue (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue
        this.props.dispatch(currentRegIdCreator(tempValue))
        if (this.props.searchType == 'clinics') {
            var url = formUrl('/search/clinics', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: tempValue
                },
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
            ])
            this.props.history.pushState(null, url)
        } else if (this.props.searchType == 'doctors') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: tempValue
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
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        }
        this.setState({
            selectRegValue: newValue
        });
    },

    getSpecName: function (specId) {
        console.log("getSpecName called with id", specId)
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value == specId) {
                console.log("New spec name is ", this.props.optionsSpec[i].label)
                return this.props.optionsSpec[i].label
            }
        }
    },


    render: function () {
        var query = this.props.searchType == 'doctors' ? formQuery([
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
                value: this.props.orderBy
            },
        ]) : formQuery([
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

        var indexSearchStyle = {
            marginTop: 74
        };
        return (

            <div style={(this.props.index) ? indexSearchStyle : {}} id="search">
                <div id="especialidade-container">
                    <label className="search-label" htmlFor="especialidade">Especialidade: </label>

                    <div name="especialidade" id="especialidade">
                        <Select ref="stateSelect" autofocus
                                options={this.props.optionsSpec}
                                optionRenderer={this.renderOption}
                                value={this.props.specialityId == 'all' ? undefined : this.props.specialityId}
                                onChange={this.updateSpecValue}
                                valueRenderer={this.renderSpecValue}
                                searchable={this.state.searchable}
                                placeholder="enter speciality"/>
                    </div>

                </div>


                <div id="location-container">
                    <label className="search-label" htmlFor="location">Localização: </label>

                    <div name="location" id="location">
                        <Select ref="stateSelect"
                                options={this.props.optionsReg}
                                optionRenderer={this.renderOption}
                                value={this.state.selectRegValue}
                                onChange={this.updateRegValue}
                                valueRenderer={this.renderRegValue}
                                searchable={this.state.searchable}
                                placeholder="enter region"/>
                    </div>
                </div>
                {console.log("Props in Search are: ", this.props)}
                <Link id="pesquisar"
                      to={`/search/${this.props.searchType}`}
                      query={query}>Pesquisar</Link>

            </div>
        );
    }
});

module.exports=SearchField