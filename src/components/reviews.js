var React = require('react');

var ReviewList = React.createClass({



    render: function () {
        var reviewNodes = this.props.data.map(function (review) {
            return (
                <Review key={review.review_id} data={review}>
                </Review>
            );
        });
        return (
            <div> {reviewNodes}</div>
        )
    }
});

var Review = React.createClass({
    render: function () {
        return (
            <div className="aval">
                <span>{this.props.data.authorName}</span><span
                data-rating={this.props.data.scoreProf}>Profisionalismo</span><span
                data-rating={this.props.data.scoreAtent}>Atenção</span><span data-rating={this.props.data.scorePrice}>Preço\Qualidade</span>

                <div>{this.props.data.reviewText}</div>
            </div>
        );
    }
});

module.exports = ReviewList;