import React from "react";
import logo from "../../src/logo1.webp";
import ItemDetails from "./ItemDetails";
import Seller from "./Seller";
import Billing from "./Billing";
import Shipping from "./Shipping";
import Order from "./Order";
import InvoiceDetails from "./InvoiceDetails";
const Invoice = () =>{
  return <>
  <div className="">
    <div className="container">
      <div className="row">
      <div className="col"><img  className="logo"
      src={logo} alt="Logo"/></div>
      <div className="col"> Tax Invoice/Bill of Supply/Cash Memo</div>
      </div>
      <div className="row">
        <div className="col"><Seller/></div>
        <div className="col"><Billing/></div>
      </div>
      <div className="row">
        <div className="col-6"> <></></div>
        <div className="col-6"><Shipping/></div>
        </div>
       <div className="row">
         <div className="col"><Order/></div>
         <div className="col"><InvoiceDetails/></div>
       </div>
    </div>
  <form>
    <br/>
    <ItemDetails/>
    <br/>
    
    
</form>
<br/>

    </div>
    </>
}

export default Invoice;