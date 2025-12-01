import React, { useEffect, useState } from 'react'
import "../../Style/address.css";
import ApiService from '../../Service/ApiService';
import { useNavigate, useLocation } from 'react-router-dom';
const AddressPage = () => {

    const [address, setAddress] = useState({
        street:'',
        city:'',
        state:'',
        zipCode:'',
        country:''
    });

    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(()=>{
        if (location.pathname === '/edit-address') {
            fetchUserInfo();
        }
    },[location.pathname])

   const fetchUserInfo =async()=>{
       try {
        const response = await ApiService.getLoggedInUserInfo();
        if (response.user.address) {
            setAddress(response.user.address)
        }
       } catch (error) {
        setError(error.response?.data?.message || error.message || "unable to fetch user information")
       }
   };

   const handleChnage = (e) =>{
    const {name, value} = e.target;
    setAddress((prevAddress) =>({
        ...prevAddress,
        [name]: value
    }))
   }

   const handleSubmit = async(e) =>{
    e.preventDefault();
    try {
        await ApiService.saveAddress(address);
        navigate("/profile")
    } catch (error) {
        setError(error.response?.data?.message || error.message || "failed to save/update address")
    }
   }
  return (
    <div className='address-page'>
        <h2>{location.pathname === '/edit-address' ? 'Edit Address' : 'Add Address'}</h2>
        {error && <p className='error-message'>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label >
            Street:
            <input
            name='street'
            value={address.street}
            onChange={handleChnage}
            required
            />
        </label>

        <label >
            City:
            <input
            name='city'
            value={address.city}
            onChange={handleChnage}
            required
            />
        </label>

        <label >
            State:
            <input
            name='state'
            value={address.state}
            onChange={handleChnage}
            required
            />
        </label>

        <label >
            ZipCode:
            <input
            name='zipCode'
            value={address.zipCode}
            onChange={handleChnage}
            required
            />
        </label>

        <label >
            Country:
            <input
            name='country'
            value={address.country}
            onChange={handleChnage}
            required
            />
        </label>
        <button  type='submit'>{location.pathname === '/edit-address' ? 'Edit Address' : 'Save Address'}</button>
      </form>
    </div>
  )
}

export default AddressPage
