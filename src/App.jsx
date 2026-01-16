import React, { useState, useEffect } from 'react';
import { Printer } from 'lucide-react';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import { initialCategories, initialClientDetails } from './data/initialData';

function App() {
  const [categories, setCategories] = useState(initialCategories);
  const [clientDetails, setClientDetails] = useState(initialClientDetails);
  const [isPrinting, setIsPrinting] = useState(false);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [columnVisibility, setColumnVisibility] = useState({
    rate: true,
    days: true,
    total: true
  });

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-inter overflow-hidden print:h-auto print:overflow-visible">
      {/* Sidebar / Editor */}
      <div className={`w-1/3 min-w-[400px] border-r border-gray-300 transition-all duration-300 ${isPrinting ? 'hidden' : 'block'}`}>
        <InvoiceForm
          categories={categories}
          setCategories={setCategories}
          clientDetails={clientDetails}
          setClientDetails={setClientDetails}
          globalDiscount={globalDiscount}
          setGlobalDiscount={setGlobalDiscount}
          columnVisibility={columnVisibility}
          setColumnVisibility={setColumnVisibility}
        />
      </div>

      {/* Preview Section */}
      <div className="flex-1 overflow-auto bg-gray-500 p-8 flex justify-center print:p-0 print:bg-white print:overflow-visible print:block">
        <div className="relative print:static">
          {/* Toolbar */}
          <div className={`absolute -top-12 right-0 flex gap-2 ${isPrinting ? 'hidden' : ''}`}>
            <button
              onClick={handlePrint}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 flex items-center gap-2"
            >
              <Printer size={16} /> Print / Save PDF
            </button>
          </div>

          <InvoicePreview
            categories={categories}
            clientDetails={clientDetails}
            globalDiscount={globalDiscount}
            columnVisibility={columnVisibility}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
