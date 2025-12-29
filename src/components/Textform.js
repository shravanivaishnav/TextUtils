import React,{useState} from 'react'

export default function Textform(props) 
{
    const [text, setText] = useState('ENTER TEXT HERE');
    const handleUpClick = ()=>{
     console.log("Uppercase was clicked");
    let newText = text.toUpperCase();
    setText(newText);
    props.yoboy("Text has been converted to uppercase!","success");

    }
    const handleLowerClick = ()=>{
     console.log("Lowercase was clicked");
    let newText = text.toLowerCase();
    setText(newText);
    props.yoboy("Text has been converted to lowercase!","success");
    }

    const handleonchange = (event)=>{
        console.log("on change");
        setText(event.target.value);

    }

    const Reversetext = ()=>{
        let newText=text.split("").reverse().join("");
        setText(newText);
        props.yoboy("Text has been reversed!","success");
    }
     
    const Cleartext = ()=>{
        setText("");
    }   
     
    return (
        <div>
           <h1 style={{color: props.textColor}} color={props.changebgred}>{props.heading}</h1>
            <div className="mb-3">
                <label for="MyBox" className="form-label"></label>
                <textarea className="form-control" id="MyBox"value={text} onChange={handleonchange} rows="12" style={{ backgroundColor: props.mode === 'dark' ? 'grey' : 'white', color: props.textColor }}></textarea>
                <button className="btn btn-danger"onClick={handleUpClick}>Convert to Uppercase</button>
                <button className="btn btn-danger mx-2 my-2"onClick={handleLowerClick}>Convert to Lowercase</button>
                <button className="btn btn-danger" onClick={Reversetext}>Reverse Text</button>
                  <button className="btn btn-danger mx-2"  onClick={Cleartext} >Clear Text</button>
                 
            </div>
            <div className="container" style={{color: props.textColor}}>
                <h2>Your text summary</h2>
                <p>{text.split(" ").length} words and {text.split("").length} characters</p>
                <p>{0.008 * text.split(" ").length} Minutes read</p>
                <h2>Preview</h2>
                <p>{text}</p>
            </div>
        </div>
    )
}
