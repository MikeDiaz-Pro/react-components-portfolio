import React from "react";
import PropTypes from "prop-types";

export const Button = ({label, variant = "primary", onClick}) => {
    const base = "px-4 py-2 rounded font-medium focus:outline-none"
    const styles = {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300"
    }

    return (
        <button
        className={`${base} ${styles[variant]}`}
        onClick={onClick}
        >
            {label}
        </button>
    )
}

Button.propTypes = {
    label: PropTypes.string.isRequired,
    variant: PropTypes.oneOf(["primary", "secondary"]),
    onClick: PropTypes.func
}

Button.defaultProps = {
  variant: "primary",
}