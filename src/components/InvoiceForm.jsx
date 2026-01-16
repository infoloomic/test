import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { productCatalog } from '../data/productCatalog';

const InvoiceForm = ({ categories, setCategories, clientDetails, setClientDetails, globalDiscount, setGlobalDiscount, columnVisibility, setColumnVisibility }) => {
    const [expandedCategory, setExpandedCategory] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchQty, setSearchQty] = useState(1);
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        if (searchTerm.trim() === '') {
            setSearchResults([]);
            return;
        }
        const results = productCatalog.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setSearchResults(results);
    }, [searchTerm]);

    const addProductFromSearch = (product) => {
        if (!product.category) {
            alert('This product does not have a category assigned.');
            return;
        }
        addItem(product.category, { ...product, quantity: searchQty });
        setSearchTerm('');
        setSearchQty(1);
        setExpandedCategory(product.category);
    };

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

    const addItem = (catId, productDetails = null) => {
        setCategories(prev => prev.map(cat => {
            if (cat.id !== catId) return cat;
            return {
                ...cat,
                items: [...cat.items, {
                    id: Date.now(),
                    name: productDetails ? productDetails.name : '',
                    quantity: productDetails ? productDetails.quantity : 1,
                    unit: productDetails ? productDetails.unit : 'Nos',
                    rate: productDetails ? productDetails.rate : 0,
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
        <div className="bg-white p-6 rounded-lg shadow-md h-full overflow-y-auto relative">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Quotation</h2>

            {/* Product Search Bar */}
            <div className="mb-6 relative z-50">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Add Product</label>
                <div className="flex gap-2">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search specific product to add..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full border rounded p-2 pl-9 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Plus className="absolute left-2.5 top-2.5 text-gray-400" size={18} />
                    </div>
                    <div className="w-20">
                        <input
                            type="number"
                            min="1"
                            step="any"
                            value={searchQty}
                            onChange={(e) => setSearchQty(e.target.value)}
                            className="w-full border rounded p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Qty"
                        />
                    </div>
                </div>
                {searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-20 bg-white border rounded-b shadow-xl max-h-60 overflow-y-auto mt-1">
                        {searchResults.map((product, idx) => (
                            <div
                                key={idx}
                                onClick={() => addProductFromSearch(product)}
                                className="p-2 hover:bg-blue-50 cursor-pointer text-sm border-b last:border-b-0 flex justify-between items-center"
                            >
                                <span>{product.name}</span>
                                <span className="text-xs text-gray-500 uppercase bg-gray-100 px-2 py-0.5 rounded">{product.category}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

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
