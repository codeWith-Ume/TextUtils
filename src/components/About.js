
import React, { useState } from 'react'

export default function About() {

    const [myStyle, setMyStyle] = useState({
        color: 'black',
        backgroundColor: 'white'
    })

    const [btntext, setBtnText] = useState("Enable Dark Mode")

    const toggleStyle = () => {
        if (myStyle.color === 'white') {
            setMyStyle({
                color: 'black',
                backgroundColor: 'white'
            })
            setBtnText("Enable Light Mode")
        }
        else {
            setMyStyle({
                color: 'white',
                backgroundColor: 'black'
            })
            setBtnText("Enable Light Mode")
        }
    }

    return (
        <div className='container' style={myStyle}>
            <h1>About Us</h1>

            <div className="accordion" style={myStyle}>

                <details className="accordion-item" name="accordionExample" style={myStyle} open>
                    <summary className="accordion-header" style={myStyle}>
                        Accordion Item #1
                        <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m2 5 6 6 6-6" />
                        </svg>
                    </summary>

                    <div className="accordion-body" style={myStyle}>
                        <strong>This is the first item's accordion body.</strong> It is shown by default because the <code>open</code> attribute is present. The native <code>&lt;details&gt;</code> element handles all the show/hide logic without any JavaScript.
                    </div>
                </details>

                <details className="accordion-item" name="accordionExample" style={myStyle}>
                    <summary className="accordion-header" style={myStyle}>
                        Accordion Item #2
                        <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m2 5 6 6 6-6" />
                        </svg>
                    </summary>

                    <div className="accordion-body" style={myStyle}>
                        <strong>This is the second item's accordion body.</strong> The <code>name</code> attribute groups this with other accordion items.
                    </div>
                </details>

                <details className="accordion-item" name="accordionExample" style={myStyle}>
                    <summary className="accordion-header" style={myStyle}>
                        Accordion Item #3
                        <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m2 5 6 6 6-6" />
                        </svg>
                    </summary>

                    <div className="accordion-body" style={myStyle}>
                        <strong>This is the third item's accordion body.</strong> This exclusive accordion behavior is built into the browser.
                    </div>
                </details>

            </div>

            <div className="container">
                <button
                    onClick={toggleStyle}
                    type="button"
                    className="theme-primary btn-solid btn-styled"
                >
                    {btntext}
                </button>
            </div>

        </div>
    )
}
