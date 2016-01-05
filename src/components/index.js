var React = require('react');
var connect = require('react-redux').connect;
import Counters from './counters.js'
import SearchField from './searchfield.js'
import {mapStateToProps} from './mapstatetoprops.js'


var IndexContainer = React.createClass({
    render: function () {
        var index = true;
        return (
            <div>
                <Counters />

                <div id="top-menu">
                    <SearchField index={index}
                        {...this.props}
                                 history={this.context.history}/>
                </div>
                {console.log("IndexContainer props are ", this.props)}
                <img id="index-logo" src="/resources/images/logo.png"/>
            </div>
        );
    }
});

IndexContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};


var Index = connect(mapStateToProps)(IndexContainer);

module.exports=Index