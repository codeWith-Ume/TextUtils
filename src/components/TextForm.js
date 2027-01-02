import React,{useState} from 'react'

export default function TextForm(props) {
    const handleUpClick = () => {
        console.log("Uppercase Clicked" + text);
        let newText = text.toUpperCase()
        setText(newText);
    }

    const handleOnchange = (event) => {
        console.log("Onchangedd!!");
        setText(event.target.value);
        
    }

    const handleDownClick = () => {
        let newText = text.toLowerCase()
        setText(newText);
    }

    const handleTitleClick = () => {
        let newText = text.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        setText(newText);
    }

    const handleRemoveVowelsClick = () => {
        let newText = text.replace(/[aeiou]/gi,"");
        setText(newText);
    }

    const handleRemoveConsonantsClick = () => {
        let newText = text.replace(/[bcdfghjklmnpqrstvwxyz]/gi,"");
        setText(newText);
    }

    const handleRemoveDigitClick = () => {
        let newText = text.replace(/[0-9]/gi,"");
        setText(newText);
    }

    const handleClearClick = () => {
        let newText = '';
        setText(newText);
    }
    
    const handleCopyText = () => {
        let newText = '';
        setText(newText);
    }
    const [text , setText] = useState("Enter text here");
    return (
        <>
            <div className="form-field">
                    <h1>{props.heading}</h1>
                    <label for="myBox" className="form-label mt-5" >Enter your text below</label>
                    <textarea className="form-control" value={text} onChange={handleOnchange} id="myBox" rows="8"></textarea>
            </div>
            <button className="btn btn primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn primary mx-2" onClick={handleDownClick}>Convert to Lowercase</button>
            <button className="btn btn primary mx-2" onClick={handleTitleClick}>Convert to Titlecase</button>
            <button className="btn btn primary mx-2" onClick={handleRemoveVowelsClick}>Remove Vowels</button>
            <button className="btn btn primary mx-2" onClick={handleRemoveConsonantsClick}>Remove Consonants</button>
            <button className="btn btn primary mx-2" onClick={handleRemoveDigitClick}>Remove Digits</button>
            <button className="btn btn primary mx-2" onClick={handleClearClick}>Clear Text</button>
            <button className="btn btn primary mx-2" onClick={handleCopyText}>Copy Text</button>
            <div className="container my-2 mt-10">
                <h2>Your text summary</h2>
                <p><b>{text.split(" ").length} words and {text.length} characters.</b></p>
                <p><b>{0.008 * text.split(" ").length} Minutes read</b></p>
                <h2 className='preview my-2 mt-10'>Preview</h2>
                <p>{text}</p>
            </div>
        </>
    )
}
