
import './App.css';
import Invoice from './components/Invoice';
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef } from 'react';
function App() {
  const pdfRef = useRef();
  const generateInvoice = () =>{
    const input = pdfRef.current;
    html2canvas(input).then((canvas)=>{
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', "mm", 'a4', true);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth/imgWidth, pdfHeight/imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 30;
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight* ratio);
      pdf.save('invoice.pdf');
    })
  }
  return (
    <div className="App" ref={pdfRef}>
      <h1>Invoice</h1>
      <Invoice />
      <button onClick={generateInvoice} className="btn btn-primary" type="button">Generate Invoice</button>
    </div>
  );
}

export default App;
