import React,{useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = () => {
        console.log("Uppercase Clicked" + text);
        let newText = text.toUpperCase()
        setText(newText)
    }

    const handleOnchange = (event) => {
        console.log("Onchangedd!!");
        setText(event.target.value);
        
    }
    const [text , setText] = useState("Enter text here");
    return (
        <>
            <div className="form-field">
                    <h1>{props.heading}</h1>
                    <label for="myBox" className="form-label">Enter your text below</label>
                    <textarea className="form-control" value={text} onChange={handleOnchange} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn primary" onClick={handleUpClick}>Convert to Uppercase</button>
        </>
    )
}
