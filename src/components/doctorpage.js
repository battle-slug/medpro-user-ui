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
import Footer from './footer.js'
var DocContainer = React.createClass({

    render: function () {
        var index = false;
        var ind = 'doc';
        console.log("Doctor is ", this.props.doctor)

        return (
            <div id="div_especialistas_completo">
                <Header />
                <SearchField history={this.context.history} index={index}
                    {...this.props}/>

                <div id="main">
                    <div className="info">
                        <Breadcrumbs ind={ind} {...this.props}/>
                        <Doctor data={this.props.doctor}/>

                        <div className="especialidades brd-cyan-top">
                            <div>

                            </div>
                            <div>
                                <div>Serviços</div>
                                <div>
                                    <div>{this.props.doctor.services}</div>
                                </div>
                            </div>
                            <div>
                            </div>
                            <div>
                                <div>Cursos</div>
                                <div>
                                    <div>{this.props.doctor.courses}</div>
                                </div>
                            </div>
                        </div>
                        <ReviewList data={this.props.doctor.reviews}/>
                        <DocSimList doctor={this.props.doctor}/>

                        <div className="main-footer">
                            <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                                serviço melhor e mais conveniente para si
                            </div>
                        </div>

                    </div>
                    <SpecList {...this.props}/>
                </div>
                <Footer />
            </div>
        )
    }
});

DocContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doc = connect(mapStateToProps)(DocContainer);

module.exports = Doc;