var React = require('react');

var ReviewList = React.createClass({


    render: function () {
        var reviewNodes = this.props.data===null?null:this.props.data.map(function (review) {
            return (
                <Review key={review.review_id} data={review}>
                </Review>
            );
        });
        return (
            <div className="avaliacoes brd-cyan-top"><h1>Avaliações</h1>{reviewNodes}</div>
        )
    }
});

var Review = React.createClass({
    render: function () {
        return (


            <div>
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
            </div>

        );
    }
});

module.exports = ReviewList;