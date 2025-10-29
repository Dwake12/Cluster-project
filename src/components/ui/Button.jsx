import React from 'react';
import '../../styles/ui-styles/ui.css'

const Button = ({
    buttonContent,
    variant = 'default',
    size = 'medium',
    onClick,
    type = 'button',
    disabled = false,
    customClass = ''
}) => {
    const buttonClasses = `ui-button ui-button-${variant} ui-button-${size} ${customClass}`.trim();
    
    return(
        <button 
            type={type}
            className={buttonClasses}
            onClick={onClick}
            disabled={disabled}
        >
            {buttonContent}
        </button>
    )
}

export default Button;