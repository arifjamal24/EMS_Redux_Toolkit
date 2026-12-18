import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeEmployeePopup } from '../../store/features/popup/popup.slice';
import { postEmployee } from '../../store/features/employee/employee.thunk';

const EmployeePopup = () => {

    const [formDetails, setFormDetails] = useState({
        profileUrl: '',
        name:'',
        email:'',
        bio: '',
        highlight: false
    });

    const dispatch = useDispatch();
    const popup = useSelector(state => state.popup.employeePopup);

    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setFormDetails({
            ...formDetails,
            [name]: value
        })

    }

    const handleSubmit = async () => {
      await dispatch(postEmployee(formDetails))
      dispatch(closeEmployeePopup())
    }

        if(!popup) return null;
    
    return (
        <div onClick={()=> dispatch(closeEmployeePopup())} className='fixed top-0 left-0 w-full h-full
                bg-black/80 z-20 flex items-center justify-center'>
            <fieldset onClick={(e)=> e.stopPropagation()} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                <legend className="fieldset-legend">Employee Detail</legend>

                <label className="label">Profile Url</label>
                <input type="text" name='profileUrl' onChange={handleInputChange} className="input" placeholder="Profile Url" />

                <label className="label">Name</label>
                <input type="text" name='name' onChange={handleInputChange} className="input" placeholder="Name" />

                <label className="label">Email</label>
                <input type="email" name='email' onChange={handleInputChange} className="input" placeholder="Email" />

                <label className="label">Bio</label>
                <textarea name='bio' onChange={handleInputChange} className="textarea" placeholder="Bio"></textarea>

                <button onClick={handleSubmit} className="btn btn-neutral mt-4">Submit</button>
            </fieldset>
        </div>
    )
}

export default EmployeePopup
