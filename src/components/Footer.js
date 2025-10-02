import React from 'react'

const Footer = () => {
    const d = new Date()
    let currentyear = d.getFullYear()
    return (
        <div className="footer">
            <p>Copyright &copy;{currentyear}</p>
        </div>
    )
}

export default Footer
