var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {searchTypeCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import Doctor from './doctor.js'
import DocSimList from './similarsdocs.js'
import SpecList from './speclist.js'
import ReviewList from './reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'

var DocContainer = React.createClass({


    handleTab: function () {
        console.log("handleTabDoctor fired, field");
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
                value: this.props.network
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy == 'price' ? 'rating' : this.props.orderBy
            },
        ])
        this.props.dispatch(searchTypeCreator('clinics'))
        this.context.history.pushState(null, url)
    },

    render: function () {
        var index = false;
        var ind = 'doc';
        console.log("Doctor is ", this.props.doctor)

        return (
            <div>
                <Header />

                <div id="top-menu">
                    <div className="tabs">
                        <div className="button1notactive" onClick={this.handleTab}>* Clínicas</div>
                        <div className="button2active">* Médicos</div>
                        <span className="text">Encontre o seu médico ou clínica preferida</span>
                        <span className="arrows"></span>
                        <span className="text">Marque a sua consulta on-line!</span>
                    </div>

                    <SearchField index={index}
                        {...this.props}/>
                </div>

                <div id="body">
                    <div className="main">
                        <Breadcrumbs ind={ind} {...this.props}/>
                        <Doctor data={this.props.doctor}/>

                        <div className="break"></div>

                        <table id="detail" width="100%" cellPadding="5" cellSpacing="0">
                            <tbody>
                            <tr>
                                <td className="title" width="150">Serviços</td>
                                <td className="text">{this.props.doctor.services}</td>
                            </tr>


                            <tr>
                                <td className="title">Cursos</td>
                                <td className="text">{this.props.doctor.courses}</td>
                            </tr>
                            </tbody>
                        </table>
                        <div className="break"></div>
                        <hr />
                        <h1>Avaliações</h1>
                        <ReviewList data={this.props.doctor.reviews}/>
                        <hr />
                        <DocSimList doctor={this.props.doctor}/>

                        <div className="break"></div>
                        <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                            serviço melhor e mais conveniente para si
                        </div>
                    </div>
                    <SpecList {...this.props}/>
                </div>
                <img id="index-logo" src="/resources/images/logo.png"/>
            </div>
        )
    }
});

DocContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doc = connect(mapStateToProps)(DocContainer);

module.exports = Doc;