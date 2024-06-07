import { useState } from "react";


const InvoiceDetails = () =>{
    const [invNum, setInvnum] = useState();
    const [invDetails, setInvdetails] = useState();
    const [invDate,setInvdate] = useState();
    return (
        <>
    <label className="form-label">Invoice Details:</label>
    <input  type="text" className="form-control"  placeholder="Invoice Number"
    onChange={(event)=>setInvnum(event.target.value)} value={invNum}/>
    <input  type="text" className="form-control"  placeholder="Invoice Details"
    onChange={(event)=>setInvdetails(event.target.value)} value={invDetails}/>
    <input  type="date" className="form-control" placeholder="Invoice Date (DD.MM.YYYY)"
    onChange={(event)=>setInvdate(event.target.value)} value={invDate}/>  
    <br/>
    </>
    )
}

export default InvoiceDetails;