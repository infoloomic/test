import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { productCatalog } from '../data/productCatalog';

const InvoiceForm = ({ categories, setCategories, clientDetails, setClientDetails, globalDiscount, setGlobalDiscount, columnVisibility, setColumnVisibility }) => {
    const [expandedCategory, setExpandedCategory] = useState(null);

    const toggleCategory = (id) => {
        setExpandedCategory(expandedCategory === id ? null : id);
    };

    const handleClientChange = (e) => {
        const { name, value } = e.target;
        setClientDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (catId, itemId, field, value) => {
        setCategories(prev => prev.map(cat => {
            if (cat.id !== catId) return cat;
            return {
                ...cat,
                items: cat.items.map(item => {
                    if (item.id !== itemId) return item;

                    const updatedItem = { ...item, [field]: value };

                    // Auto-fill logic when Name changes
                    if (field === 'name') {
                        const product = productCatalog.find(p => p.name === value);
                        if (product) {
                            updatedItem.unit = product.unit;
                            updatedItem.rate = product.rate;
                        }
                    }

                    return updatedItem;
                })
            };
        }));
    };

    const addItem = (catId) => {
        setCategories(prev => prev.map(cat => {
            if (cat.id !== catId) return cat;
            return {
                ...cat,
                items: [...cat.items, {
                    id: Date.now(),
                    name: '',
                    quantity: 1,
                    unit: 'Nos',
                    rate: 0,
                    discount: 0,
                    days: 1
                }]
            };
        }));
    };

    const removeItem = (catId, itemId) => {
        setCategories(prev => prev.map(cat => {
            if (cat.id !== catId) return cat;
            return {
                ...cat,
                items: cat.items.filter(item => item.id !== itemId)
            };
        }));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Quotation</h2>

            {/* Client Details Section */}
            <div className="mb-6 space-y-3 border-b pb-6">
                <h3 className="font-semibold text-gray-700">Header Details</h3>
                <div>
                    <label className="block text-sm text-gray-600">Quotation Title / Event Info</label>
                    <input
                        type="text"
                        name="quotationTitle"
                        value={clientDetails.quotationTitle}
                        onChange={handleClientChange}
                        className="w-full border rounded p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600">Brand Name</label>
                    <input
                        type="text"
                        name="brandName"
                        value={clientDetails.brandName}
                        onChange={handleClientChange}
                        className="w-full border rounded p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600">Tagline</label>
                    <input
                        type="text"
                        name="tagline"
                        value={clientDetails.tagline}
                        onChange={handleClientChange}
                        className="w-full border rounded p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600">Address / Contact</label>
                    <input
                        type="text"
                        name="address"
                        value={clientDetails.address}
                        onChange={handleClientChange}
                        className="w-full border rounded p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-600">Total Discount (₹)</label>
                    <input
                        type="number"
                        step="any"
                        value={globalDiscount}
                        onChange={(e) => setGlobalDiscount(e.target.value)}
                        className="w-full border rounded p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="mt-4">
                    <label className="block text-sm text-gray-600 mb-2">Visible Columns</label>
                    <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={columnVisibility.rate}
                                onChange={(e) => setColumnVisibility(prev => ({ ...prev, rate: e.target.checked }))}
                                id="colRate"
                                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="colRate" className="text-sm text-gray-700">Rate</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={columnVisibility.days}
                                onChange={(e) => setColumnVisibility(prev => ({ ...prev, days: e.target.checked }))}
                                id="colDays"
                                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="colDays" className="text-sm text-gray-700">Days</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={columnVisibility.total}
                                onChange={(e) => setColumnVisibility(prev => ({ ...prev, total: e.target.checked }))}
                                id="colTotal"
                                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="colTotal" className="text-sm text-gray-700">Total</label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories & Items */}
            <div className="space-y-4">
                <h3 className="font-semibold text-gray-700">Line Items</h3>
                {categories.map((cat) => (
                    <div key={cat.id} className="border rounded-md overflow-hidden">
                        <div
                            className="bg-gray-100 p-3 flex justify-between items-center cursor-pointer hover:bg-gray-200"
                            onClick={() => toggleCategory(cat.id)}
                        >
                            <span className="font-medium text-gray-800">{cat.title}</span>
                            {expandedCategory === cat.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>

                        {expandedCategory === cat.id && (
                            <div className="p-3 bg-gray-50 space-y-3">
                                {cat.items.map((item) => (
                                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-white p-2 rounded shadow-sm">
                                        <div className="col-span-3">
                                            <input
                                                list="product-list"
                                                placeholder="Item Name"
                                                value={item.name}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'name', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-1">
                                            <input
                                                type="number"
                                                step="any"
                                                placeholder="Qty"
                                                value={item.quantity}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'quantity', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <input
                                                placeholder="Unit"
                                                value={item.unit}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'unit', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <input
                                                type="number"
                                                step="any"
                                                placeholder="Rate"
                                                value={item.rate}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'rate', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <input
                                                type="number"
                                                step="any"
                                                placeholder="Discount"
                                                value={item.discount ?? ''}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'discount', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-1">
                                            <input
                                                type="number"
                                                step="any"
                                                placeholder="Days"
                                                value={item.days}
                                                onChange={(e) => handleItemChange(cat.id, item.id, 'days', e.target.value)}
                                                className="w-full p-1 border rounded text-sm"
                                            />
                                        </div>
                                        <div className="col-span-1 flex justify-center">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); removeItem(cat.id, item.id); }}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                <button
                                    onClick={() => addItem(cat.id)}
                                    className="w-full py-2 flex items-center justify-center text-blue-600 bg-blue-50 hover:bg-blue-100 rounded border border-blue-200"
                                >
                                    <Plus size={16} className="mr-1" /> Add Item
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            {/* Product Datalist */}
            <datalist id="product-list">
                {productCatalog.map((product, index) => (
                    <option key={index} value={product.name} />
                ))}
            </datalist>
        </div>
    );
};

export default InvoiceForm;
