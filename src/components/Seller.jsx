import { useState } from "react";

const Seller = () =>{
    const [sName, setSname] = useState("");
    const [sCity, setScity] = useState("");
    const [sState,setState] = useState("");
    const [pCode, setPcode] = useState("");
    const [pNum, setPnum] = useState("");
    const [gstNum, setGstnum] = useState("");
    const [placeofSup, setPlaceofsup] = useState("");

    return (
    <>
    <label className="form-label">Seller Details:</label>
    <input type="text" className="form-control" name="sellerName" placeholder="Seller Name"
     onChange={ (event) =>setSname(event.target.value)} value={sName} />
    <label className="form-label">Address: </label>
    <input  type="text" className="form-control" name="s_city" placeholder="City"
     onChange={ (event) =>setScity(event.target.value)} value={sCity} />
    <input  type="text" className="form-control" name="s_state" placeholder="State" 
    onChange={ (event) =>setState(event.target.value)} value={sState} />
    <input  type="text" className="form-control" name="s_pincode" placeholder="Pincode"
    onChange={ (event) =>setPcode(event.target.value)}value={pCode} />
    <input  type="text" className="form-control" name="s_panNumber" placeholder="PAN Number"
    onChange={ (event) =>setPnum(event.target.value)}value={pNum} />
    <input  type="text" className="form-control" name="GSTregNumber" placeholder="GST Number"
    onChange={ (event) =>setGstnum(event.target.value)} value={gstNum}/>
    <input  type="text" className="form-control" name="placeofSupply" placeholder="Place of Supply"
    onChange={ (event) =>setPlaceofsup(event.target.value)}value={placeofSup}/>
    <br/>
    </>
    )
}

export default Seller;