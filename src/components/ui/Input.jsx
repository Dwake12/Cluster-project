import React from 'react';
import '../../styles/ui-styles/ui.css'

const Input = ({ labelContect, id, name, placeholder, type, value, onChange, required = false }) => {
    return(
        <div className='lg-form-group'>
            <label htmlFor={id}>{labelContect}</label>
            <input 
              type={type}
              id={id}
              name={name}
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              required={required}
            />
          </div>
    )
}

export default Input;