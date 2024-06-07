import { useState } from "react";

const Order = () =>{
    const [orderNo, setOrderNo] = useState("");
    const [orderDate, setOrderdate] = useState("");
    return (
        <>
    <label className="form-label">Order Details:</label>
    <input  type="text" className="form-control" name="orderNo"
    onChange={(event) => setOrderNo(event.target.value)}  value={orderNo} placeholder="Order No"/>
    <input  type="date" className="form-control" name="orderDate" 
    onChange={(event=> setOrderdate(event.target.value))} value={orderDate} placeholder="Order Date (DD.MM.YYYY)"/>
    <br/>
    </>
    )
}
export default Order;