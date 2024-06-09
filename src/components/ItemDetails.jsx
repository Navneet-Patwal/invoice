
import Item from "./Item";

const ItemDetails = () =>{



    return (
        <> 
        <label className="form-label">Item Details:</label>
        <div className="container">
            <div className="row">
                    <div className="col">SL No</div>
                    <div className="col-5">Description</div>
                    <div className="col">Unit Price</div>
                    <div className="col">Qty</div>
                    <div className="col">Net Amount</div>
                    <div className="col">Tax Rate</div>
                    <div className="col">Tax Type</div>
                    <div className="col">Tax Amount</div>
                    <div className="col">Total Amount</div>
            </div>
        </div>
        <Item/>
        
            
        
         
        </>
    )
}
export default ItemDetails;
