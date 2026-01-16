import React from 'react';

const InvoicePreview = ({ categories, clientDetails, globalDiscount, columnVisibility }) => {
    let serialNumber = 1;

    // Base columns: Sl No, Item, Qty, Unit (4)
    const baseCols = 4;
    const colSpanCount = baseCols +
        (columnVisibility.rate ? 1 : 0) +
        (columnVisibility.days ? 1 : 0) +
        (columnVisibility.total ? 1 : 0);

    const footerColSpan = colSpanCount - 1;

    const calculateGrossRowTotal = (qty, rate, days) => {
        if (!rate) return '';
        return (Number(qty) * Number(rate) * Number(days)).toLocaleString('en-IN');
    };

    const getGrossRowTotalValue = (item) => {
        return Number(item.quantity) * Number(item.rate) * Number(item.days);
    };

    const getItemDiscountValue = (item) => {
        return Number(item.discount || 0);
    };

    const grossSubTotal = categories.reduce((acc, cat) => acc + cat.items.reduce((sum, item) => sum + getGrossRowTotalValue(item), 0), 0);
    const totalItemDiscounts = categories.reduce((acc, cat) => acc + cat.items.reduce((sum, item) => sum + getItemDiscountValue(item), 0), 0);

    const grandTotal = Math.max(0, grossSubTotal - totalItemDiscounts - Number(globalDiscount || 0));

    return (
        <div className="bg-white p-8 max-w-[210mm] mx-auto min-h-[297mm] shadow-lg print:shadow-none print:p-0 print:m-0 print:w-full print:h-auto" id="invoice-preview">
            {/* Header */}
            <div className="border border-black border-b-0 p-4 text-center relative">
                <div className="flex justify-center items-center flex-col mb-2">
                    <img
                        src="/logo.jpg"
                        alt="Eliteplus Events"
                        className="h-24 object-contain filter invert"
                    />
                </div>
                <p className="text-sm font-bold uppercase tracking-wide hidden">{clientDetails.tagline}</p>
                <p className="text-sm">{clientDetails.address}</p>
            </div>

            {/* Quotation Title */}
            <div className="border border-black border-b-0 p-2 text-center bg-gray-50 border-t-2">
                <p className="font-bold text-sm uppercase">{clientDetails.quotationTitle}</p>
            </div>

            {/* Table */}
            <table className="w-full border-collapse border border-black text-xs">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border border-black p-1 w-10">Sl No</th>
                        <th className="border border-black p-1">Item</th>
                        <th className="border border-black p-1 w-16">Quantity</th>
                        <th className="border border-black p-1 w-16">UNIT</th>
                        {columnVisibility.rate && <th className="border border-black p-1 w-20">Rate</th>}
                        {columnVisibility.days && <th className="border border-black p-1 w-16">DAYS</th>}
                        {columnVisibility.total && <th className="border border-black p-1 w-24">TOTAL</th>}
                    </tr>
                </thead>
                <tbody>
                    {categories.map((category) => (
                        <React.Fragment key={category.id}>
                            {/* Category Header */}
                            <tr className="bg-gray-50">
                                <td colSpan={colSpanCount} className="border border-black p-1 text-center font-bold uppercase">
                                    {category.title}
                                </td>
                            </tr>

                            {/* Items */}
                            {category.items.map((item) => (
                                <tr key={item.id}>
                                    <td className="border border-black p-1 text-center">{serialNumber++}</td>
                                    <td className="border border-black p-1 px-2">{item.name}</td>
                                    <td className="border border-black p-1 text-center">{item.quantity}</td>
                                    <td className="border border-black p-1 text-center">{item.unit}</td>
                                    {columnVisibility.rate && (
                                        <td className="border border-black p-1 text-center">
                                            {item.rate > 0 ? item.rate : ''}
                                        </td>
                                    )}
                                    {columnVisibility.days && (
                                        <td className="border border-black p-1 text-center">{item.days}</td>
                                    )}
                                    {columnVisibility.total && (
                                        <td className="border border-black p-1 text-center">
                                            {calculateGrossRowTotal(item.quantity, item.rate, item.days)}
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </React.Fragment>
                    ))}
                </tbody>
                <tfoot>
                    <tr className="bg-gray-50 font-bold">
                        <td colSpan={footerColSpan} className="border border-black p-2 text-right">Sub Total</td>
                        <td className="border border-black p-2 text-center">
                            {grossSubTotal.toLocaleString('en-IN')}
                        </td>
                    </tr>
                    {totalItemDiscounts > 0 && (
                        <tr className="bg-gray-50 font-bold">
                            <td colSpan={footerColSpan} className="border border-black p-2 text-right">Less: Item Discounts</td>
                            <td className="border border-black p-2 text-center text-red-600">
                                - {totalItemDiscounts.toLocaleString('en-IN')}
                            </td>
                        </tr>
                    )}
                    {globalDiscount > 0 && (
                        <tr className="bg-gray-50 font-bold">
                            <td colSpan={footerColSpan} className="border border-black p-2 text-right">Less: Discount</td>
                            <td className="border border-black p-2 text-center text-red-600">
                                - {Number(globalDiscount).toLocaleString('en-IN')}
                            </td>
                        </tr>
                    )}
                    <tr className="bg-gray-100 font-bold">
                        <td colSpan={footerColSpan} className="border border-black p-2 text-right">GRAND TOTAL</td>
                        <td className="border border-black p-2 text-center">
                            {grandTotal.toLocaleString('en-IN')}
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
};

export default InvoicePreview;
