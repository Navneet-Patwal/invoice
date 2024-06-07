import React, { useEffect,useState } from "react";

import {ToWords} from "to-words";
const Item = () =>{
    const [items,setItems] = useState([
        {Sno:"",desc:"",uPrice:0,qty:0,netAmt:0,taxRate:0,taxType:"",
            taxAmt:0,total:0 }]);

    const [totalAmt=0, setTotalamt] = useState(0);
    const [totalTax=0, setTotaltax] = useState(0);

    useEffect(()=>{
        //Setting total bill amount
        setTotalamt(()=>{
          //Getting copy of all item with its corresponding total
          let data = [...items];
          //Initializing temporary variable
          let temp=0;
          //Parsing through each item to calculate bill total based on each item total amount
          for(let i=0;i<data.length;i++)
          {
            temp= parseFloat(data[i].total) + temp;
          }
          
          return temp.toFixed(2)
        })
      }
     ,[items])

     useEffect(()=>{
        setTotaltax(()=>{
            //Getting copy of all item with its corresponding total tax
            let data = [...items];
            //Initializing temporary variable
            let temp=0;
            //Parsing through each item to calculate bill total based on each item total tax amount
            for(let i=0;i<data.length;i++)
            {
              temp= parseFloat(data[i].taxAmt) + temp;
            }
            return temp.toFixed(2)
   
         })
     },[items])

    function addItem()
    {
      const newItem= {Sno:"",desc:"",uPrice:0,qty:0,netAmt:0,taxRate:0,taxType:"",
        taxAmt:0,total:0 };
        setItems((oldValue) => {
        const newArray=[];
        for(let i=0;i<oldValue.length;i++)
        {
          newArray.push(oldValue[i])
        }
        newArray.push(newItem)
        return newArray;
      })
    }

    function handleChange(index,event)
  {
    //Storing currect item value in a array object 
    let data = [...items]
    //Getting the changed input box name and their corresponding value
    data[index][event.target.name] = event.target.value;
    //Calculating the total value accordingly 
    data[index]['netAmt']=(data[index]['qty']*data[index]['uPrice']).toFixed(2)
    data[index]['taxAmt']=(data[index]['netAmt']*data[index]['taxRate']*0.01).toFixed(2)
    data[index]['total'] = (parseFloat(data[index]['netAmt'])+parseFloat(data[index]['taxAmt'])).toFixed(2);
    //Setting the new value accordingly
    setItems(data)
  }

  //number to words
   //number to words 
   const toWords = new ToWords({
    localeCode: 'en-IN',
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        // can be used to override defaults for the selected locale
        name: 'Rupee',
        plural: 'Rupees',
        symbol: '₹',
        fractionalUnit: {
          name: 'Paisa',
          plural: 'Paise',
          symbol: '',
        },
      },
    },
  });


  


    return (
        <>
        {items.map((item,index)=>(
            <div key={index} className="container">
            <div className="row">
                <input  min="1" name='Sno' className="col" type='number' onChange={event=>handleChange(index,event)}
                value={item.Sno}></input>
                <textarea  name='desc' className="col-5" onChange={(event)=>handleChange(index,event)}
                value={item.desc}></textarea>
                <input  min='0' name='uPrice'className="col" type='number'  onChange={(event)=>handleChange(index,event)}
                value={item.uPrice}></input>
                <input  min='0' name='qty'className="col" type='number'  onChange={(event)=>handleChange(index,event)}
                value={item.qty}></input>
                <input readOnly name='netAmt' className="col" type='number' value={item.netAmt}></input>
                <input  min='0' name='taxRate'className="col" type='number'  onChange={(event)=>handleChange(index,event)}
                value={item.taxRate}></input>
                <input  name='taxType'className="col" type='text'  onChange={(event)=>handleChange(index,event)}
                value={item.taxType}></input>
                <input name='taxAmt' readOnly className="col" type='number' value={item.taxAmt}></input>
                <input name='total' readOnly className="col" type='number' value={item.total}></input>
            </div>
           </div>
        ))}
        <button type="button" className="btn btn-primary"onClick={addItem}>Add Item</button>
        <div className="container">
             <div className="row">
                <div className="col-10" ><p className="T">Total:</p></div>
                <div className="col"><p className="m">{totalTax}</p></div>
                <div className="col"><p className="m">{totalAmt}</p></div>
            </div>
                <div className="row"><p className="T">Amount in Words:</p></div>
                <div className="row"><p className="T">{toWords.convert(totalAmt)}</p></div>
                <div className="row"><p className="m">For company exports</p></div>
                <div className="row"><input className="col-4" type="file" placeholder="signature"/></div>
                <div className="row"><p className="m">Authorized Signatory</p></div>
                <select className="row" classname="custom-select">
                <option>Whether tax is payable under reverse charge</option>
                 <option value="1">No</option>
                 <option value="2">Yes</option>
                </select>
        </div>
           </>
    )
}

export default Item;