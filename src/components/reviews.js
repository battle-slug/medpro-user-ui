var React = require('react');

var ReviewsList = React.createClass({

    render: function () {
        var reviewNodes = this.props.data===null?null:this.props.data.map(function (review) {
            return (
              <Review key={review.review_id} data={review}>
              </Review>
            );
        });
        return (
          <section className="doctor__section">
            <h3 className="doctor__header">Avaliações</h3>
            <ul className="admin-list admin-list--reviews">
              {reviewNodes}
            </ul>
          </section>

          /*<div className="avaliacoes brd-cyan-top"><h1>Avaliações</h1>{reviewNodes}</div>*/
        )
    }
});

var Review = React.createClass({
    render: function () {
        return (
					<li className="admin-list__line">

						<div className="admin-list__block">
							<div className="admin-list__item">{this.props.data.authorName}</div>
						</div>

						<div className="admin-list__block">
							<div className="rating__block">
								<span className="rating__value">{this.props.data.score}</span>
								<span className="rating__overall">5</span>
							</div>
						</div>

						<div className="admin-list__block">
							<div className="admin-list__item">18/06/16</div>
						</div>

						<section className="review">
							<div className="review__block">
								<p className="review__describe">
								  {this.props.data.reviewText}
								</p>
							</div>
						</section>
					</li>

            /*<div>
                <div>
                    <div>{this.props.data.authorName}</div>
                    <div>
                        <div>{this.props.data.score}</div>
                        <div className={"rating"+this.props.data.score*2}>
                            <div className="rating-static"></div>
                            Score
                        </div>
                    </div>

                </div>
                <div>
                    {this.props.data.reviewText}
                </div>
            </div>*/

        );
    }
});

module.exports = ReviewsList;
