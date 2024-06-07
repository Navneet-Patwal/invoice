const Billing = () =>{
    return (
        <>
    <label className="form-label">Billing Details:</label>
    <input  type="text" className="form-control" name="b_city" placeholder="City" />
    <input  type="text" className="form-control" name="b_state" placeholder="State" />
    <input  type="number" className="form-control" name="b_pincode" placeholder="Pincode" />
    {/* <label for="b_utCode">State/UT code</label> */}
    <input  type="text" className="form-control" name="b_utCode" placeholder="State/UT Code"/>
    <input  type="text" className="form-control" name="placeofDelivery" placeholder="Place Of Delivery"/>
    <br/>
    </>
    )
}

export default Billing;