import { useState } from "react";

const Shipping =() =>{
 
    const [shCity, setShcity] = useState("");
    const [shState, setShstate] = useState("");
    const [shPin, setShpin] = useState();
    const [utCode,setUtcode] = useState();
    const [placeofShipping, setPlaceofshipping] = useState("");

    return (
        <>
    <label className="form-label">Shipping Details:</label>
    <input  type="text" className="form-control" name="sh_city" value={shCity} placeholder="City"
    onChange={(event)=>{ setShcity(event.target.value)}} />
    <input  type="text" className="form-control" name="sh_state" value={shState} placeholder="State"
    onChange={(event)=>{ setShstate(event.target.value)}}  />
    <input  type="number" className="form-control" name="sh_pincode" value={shPin} placeholder="Pincode" 
    onChange={(event)=>{ setShpin(event.target.value)}} />
    {/* <label for="sh_utCode">State/UT code</label> */}
    <input  type="text" className="form-control" name="sh_utCode" value={utCode} placeholder="State/UT Code" 
    onChange={(event)=>{ setUtcode(event.target.value)}} />
    <input  type="text" className="form-control" name="placeofShipping" value={placeofShipping} placeholder="Place Of Shipping"
    onChange={(event)=>{ setPlaceofshipping(event.target.value)}} />
    <br/>
    </>
    )
}

export default Shipping;