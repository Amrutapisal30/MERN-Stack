import React from 'react'
import { useState } from 'react';
import './validation.css'

function Validation() {

    const [nameErr, setNameErr] = useState();
    const [addressErr, setAddressErr] = useState();
    const [passwordErr, setPasswordErr] = useState(true);
    const [mobileErr, setMobileErr] = useState(true);
    const [emailErr, setEmailErr] = useState(true)
    const moNo = new RegExp(/^\d{1,10}$/)
    const eMail = new RegExp('(^[a-zA-Z0-9@#$%&*]{2,9})+([@#$%&*]{1,1})+([a-zA-Z0-9@#$%&*]{3,10})$');

    function nameHandler(event) {
        let e=event.target.value.length
        if (e >= 5) {
            setNameErr(true)
        }
        else {
            setNameErr(false)
        }
    }
    function mobileHandler(event) {
        if (!moNo.test(event.target.value)) {
            setMobileErr(false)
        }
        else {
            setMobileErr(true)
        }
    }
    function passwordHandler(event) {
        if (!eMail.test(event.target.value)) {
            setPasswordErr(false)
        }
        else {
            setPasswordErr(true)
        }
    }

    function emailHandler(event) {
        if (!eMail.test(event.target.value)) {
            setEmailErr(false)
        }
        else {
            setEmailErr(true)
        }
    }

    function addressHandler(event) {
        let e=event.target.value.length
        if (e > 0) {
            setAddressErr(true)
        }
        else {
            setAddressErr(false)
        }
    }
    return (
        <>
            <div className="container" id='form' >
                <form>
                    <div className="mb-3">
                        <label for="user1" className="form-label"> Name</label>
                        <input type="text" className="form-control" id="name" placeholder="Enter  Name" onChange={ nameHandler} />
                        {nameErr ? "" : <span style={{ color: 'red' }}>Inavlid  Name</span>}
                    </div>
                    <div className="mb-3">
                        <label for="user1" className="form-label"> Email</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter  Email" onChange={emailHandler} />
                        {emailErr ? "" : <span style={{ color: 'red' }}>Inavlid Email </span>}
                    </div>

                    <div class="mb-3">
                        <label for="pass" className="form-label">Passsword</label>
                        <input type="password" className="form-control" id="password" placeholder="Enter Password" onChange={passwordHandler} />
                        {passwordErr ? "" : <span style={{ color: 'red' }}>Invalid password</span>}
                    </div>

                    <div class="mb-3">
                        <label for="mno" className="form-label">Mobile number</label>
                        <input type="number" className="form-control" id="mobile" placeholder="Enter Mobile Number" onChange={mobileHandler} />
                        {mobileErr ? "" : <span style={{ color: 'red' }}>Invalid mobile number</span>}
                    </div>

                    <div class="mb-3">
                        <label for="pass" className="form-label">Address</label>
                        <input type="text" className="form-control" id="address" placeholder="Enter Address" onChange={addressHandler} />
                        {addressErr ? "" : <span style={{ color: 'red' }}>requried address</span>}
                    </div>
                    <div className="mb-3">
                        <button className="btn btn-primary" type="submit">Submit form</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Validation