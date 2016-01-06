var React = require('react');
var Link = require('react-router').Link;
import DoctorClinicsList from './doctorclinicslist.js'
import SpecialityList from './specialitylist.js'
import {docIndDispatcher} from './dispatchers.js'

var Doctor = React.createClass({

    handleSchedule: function () {
        docIndDispatcher(this.props.data)
    },

    render: function () {
        console.log("Doctor in Doctor is ", this.props.data)
        return (
            <div className="person">
                <div className="photo">
                    <Link to={`/doctors/${this.props.data.doctor_id}`}><img className="circular"
                                                                            src={'/resources/pics/' + this.props.data.image + '.png'}/></Link><br />esperiençia
                    <br /> {new Date().getFullYear() - this.props.data.startedWorking} anos
                </div>

                <div className="info">
                    <Link to={`/doctors/${this.props.data.doctor_id}`}>
                        <h1>{this.props.data.firstName} {this.props.data.lastName} </h1></Link>
                    <SpecialityList data={this.props.data.specialities}/>


                    <div className="description">{this.props.data.description}</div>
                    <div className="break"></div>
                    <Link to={`/schedule`}><span className="marcar" onClick={this.handleSchedule}>*Marcar consulta</span></Link>


                    <div className="price">

    <span
        className="title">{this.props.data.price == null && !this.props.ind ? null : 'Preço: '}</span> <span
                        className="coast">{this.props.data.price == null && !this.props.ind ? null : this.props.data.price == null && this.props.ind ? this.props.data.clinics[0].price.toFixed(2) + ' €' : this.props.data.price.toFixed(2) + ' €'}</span >

                    </div>

                    <div className="break"></div>

                    {this.props.ind ? null :
                        <DoctorClinicsList data={this.props.data.clinics} doctor={this.props.data}/>}


                    <div className="rating">
                        <span className="title"> Rating </span> <span
                        className="bal"> {this.props.data.rating}</span><span className="total-bal">/10</span></div>
                    <div className="avaliacoes">
                        <span className="title">Avaliações</span> <span
                        className="bal">{this.props.data.reviewsNumber}</span>
                    </div>
                </div>
                <div className="break"></div>
            </div>
        );
    }
});


module.exports = Doctor;