var React = require('react');
var moment = require('moment');


var LeftArrow = React.createClass({
    render: function () {

        return <span className="outobro_before" onClick={this.props.previous}></span>
    }
});

var LeftArrowEmpty = React.createClass({
    render: function () {
        return <span className="outobro_before_off"></span>
    }
});

var Calendar = React.createClass({
    getInitialState: function () {
        return {
            month: this.props.selected.clone(),
            selected: this.props.selected.clone()
        };
    },

    previous: function () {
        var month = this.state.month;
        month.add(-1, "M");
        this.setState({month: month});
    },

    next: function () {
        var month = this.state.month;
        month.add(1, "M");
        this.setState({month: month});
    },

    select: function (day) {
        this.setState({month: day.date, selected: day.date});
        console.log("Selected called, ", day);
        console.log("Week number is ", day.date.isoWeek())
    },

    render: function () {

        var leftArr;
        if (this.state.month.isAfter(this.props.selected, 'month')) {
            leftArr = <LeftArrow previous={this.previous}/>
        } else {
            leftArr = <LeftArrowEmpty />
        }

        return <div id="calendar">
            <div className="top">
                {leftArr}
                <span className="outobro">{this.renderMonthLabel()}</span>
                <span className="outobro_after" onClick={this.next}></span>
            </div>

            <DayNames />

            {this.renderWeeks()}

            <Times />

            <div className="legend">
                <span className="marca">A sua marcação</span>
                <span className="ocupado">Ocupado</span>
                <span className="vasio">Vasio</span>
            </div>
        </div>;
    },

    renderWeeks: function () {
        var weeks = [],
            done = false,
            date = this.state.month.clone().startOf("month").add("w" - 1).day(1),
            monthIndex = date.month(),
            count = 0;

        while (!done) {
            weeks.push(<Week key={date.toString()} date={date.clone()} month={this.state.month} select={this.select}
                             selected={this.state.selected}/>);
            date.add(1, "w");
            done = count++ > 2 && monthIndex !== date.month();
            monthIndex = date.month();
        }

        return weeks;
    },

    renderMonthLabel: function () {
        return <span>{this.state.month.format("MMMM, YYYY")}</span>;
    }
});

var DayNames = React.createClass({
    render: function () {
        return <div className="day_names">
            <div className="day">{moment.weekdaysShort()[1]}</div>
            <div className="day">{moment.weekdaysShort()[2]}</div>
            <div className="day">{moment.weekdaysShort()[3]}</div>
            <div className="day">{moment.weekdaysShort()[4]}</div>
            <div className="day">{moment.weekdaysShort()[5]}</div>
            <div className="day">{moment.weekdaysShort()[6]}</div>
            <div className="day">{moment.weekdaysShort()[0]}</div>
        </div>;
    }
});

var Times = React.createClass({
    render: function () {
        return (
            <div className="times">
                <span className="title">Horário</span>

                <div className="time">8.00 - 9.00</div>
                <div className="time bred">9.00 - 10.00</div>
                <div className="time bred">10.00 - 11.00</div>
                <div className="time">11.00 - 12.00</div>
                <div className="time">12.00 - 13.00</div>
                <div className="time bred">14.00 - 15.00</div>
                <div className="time">15.00 - 16.00</div>
                <div className="time bred">16.00 - 17.00</div>
                <div className="time">17.00 - 18.00</div>
                <div className="time bred">18.00 - 19.00</div>
                <div className="time">19.00 - 20.00</div>
            </div>
        );
    }
});

function isEven(n) {
    return n % 2 == 0;
}

var Week = React.createClass({
    render: function () {
        var days = [],
            date = this.props.date,
            month = this.props.month;

        for (var i = 0; i < 7; i++) {
            var day = {
                name: date.format("dd").substring(0, 1),
                number: date.date(),
                isPast: date.isBefore(new Date(), "day"),
                isCurrentMonth: date.month() === month.month(),
                isToday: date.isSame(new Date(), "day"),
                date: date
            };

            if (day.isPast) {
                days.push(<div key={day.date.toString()}
                               className="day pastDay">{day.number}</div>);
            }


            else {
                days.push(<div key={day.date.toString()}
                               className={"day" + (day.isToday ? " today" : "") + (day.isCurrentMonth ? "" : " different-month") + (day.date.isSame(this.props.selected) ? " selected" : "")}
                               onClick={this.props.select.bind(null, day)}>{day.number}</div>);
            }
            date = date.clone();
            date.add(1, "d");

        }


        return <div className="week" key={days[0].toString()}>
            {days}
        </div>
    }
});

module.exports = Calendar;