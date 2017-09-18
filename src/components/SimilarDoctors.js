var React = require('react');
var Link = require('react-router').Link;

import {USER_PIC_PATH} from './env_variables.js'

var SimilarDoctorsList = React.createClass({
    getInitialState: function () {
        return {data: []};
    },

    componentWillReceiveProps: function (nextProps) {

        $.ajax({
            url: "/api/alike/doctors/" + nextProps.data.doctor_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({
                    data: data
                })

            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },


    render: function () {
      var doctorNodes = this.state.data.map(function (doc) {
          return (
            <SimilarDoctor key={doc.doctor_id} data={doc}>
            </SimilarDoctor>
          );
      });
      return (
        <section className="doctor__section">
          <h3 className="doctor__header">Especialistas parecidos</h3>
          <ul className="doctor doctor--user doctor--recommend">
            {doctorNodes}
          </ul>
        </section>
      );
    }
});

var SimilarDoctor = React.createClass({
    render: function () {
        return (
					<li className="doctor__item">
						<div className="doctor__image">

                            {this.props.data.image === null ? <span className="no-image"><i className="fa fa-camera" aria-hidden="true"></i></span> :
                                <Link to={`/doctors/${this.props.data.doctor_id}`}>
                                    <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.data.firstName + ' ' + this.props.data.lastName} width="115" height="115"/>
                                </Link>}
						</div>
						<div className="doctor__block">
							<div className="doctor__title">
								<h2 className="doctor__name">
									<Link to={`/doctors/${this.props.data.doctor_id}`}>{this.props.data.firstName+' '+this.props.data.lastName}</Link>
								</h2>

								<div className="rating">
									<div className="rating__block">
										<span className="rating__name">Rating</span>
										<span className="rating__value">{this.props.data.rating}</span>
										<span className="rating__overall">5</span>
									</div>
									<div className="rating__block">
										<span className="rating__name">Avaliações</span>
										<span className="rating__value">{this.props.data.reviewsNumber}</span>
									</div>
								</div>
							</div>
							<div className="doctor__specs">urologia, cirurgia, andrologia</div>

							<div className="doctor__additional doctor__additional--experience">
								<span>Esperiência</span>
								<span className="doctor__additional-value">33 anos</span>
							</div>
							<div className="doctor__additional">
								<span>Preço</span>
								<span className="doctor__additional-value">49€</span>
							</div>
						</div>
					</li>

          /*<div>
              <div>
                  <div>
                  <Link to={`/doctors/${this.props.data.doctor_id}`}><img
                      className="photo_circular"
                      src={'/resources/pics/' + this.props.data.image + '.png'}/></Link></div>
                  <div>

                      <Link
                          to={`/doctors/${this.props.data.doctor_id}`}>{this.props.data.firstName+' '+this.props.data.lastName}</Link>
                  </div>
              </div>
              <div>
                  <div className="rating">
                      <div className="title">Rating</div>
                      <div className="value">{this.props.data.rating}</div>
                      <div className="total">/10</div>
                  </div>
                  <div className="aval">
                      <div className="title">Avaliações</div>
                      <div className="value">{this.props.data.reviewsNumber}</div>
                  </div>
              </div>
          </div>*/
        )
    }
});

module.exports = SimilarDoctorsList;
